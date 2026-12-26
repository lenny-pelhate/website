"""Longstaff-Schwartz (2001) pricing of an American/Bermudan option under GBM."""
import numpy as np

def paths(S0, r, sigma, T, N, M, rng):
    """Exact GBM simulation with antithetic variates. Shape (M, N+1)."""
    Z = rng.standard_normal((M // 2, N))
    Z = np.vstack([Z, -Z])
    dt = T / N
    logS = np.cumsum((r - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z, axis=1)
    return S0 * np.exp(np.hstack([np.zeros((len(Z), 1)), logS]))

def basis(x, degree):
    return np.vander(x, degree + 1, increasing=True)      # 1, x, x^2, ...

def lsm_fit(S, K, r, dt, degree=3):
    """Backward induction. Returns (in-sample price, regression coefficients)."""
    N = S.shape[1] - 1
    disc = np.exp(-r * dt)
    cash = np.maximum(K - S[:, N], 0.0)                   # Z at tau = N
    betas = {}
    for n in range(N - 1, 0, -1):
        cash *= disc                                      # Y: discounted to time n
        h = np.maximum(K - S[:, n], 0.0)
        itm = h > 0
        if itm.sum() <= degree:
            continue
        X = basis(S[itm, n] / K, degree)
        betas[n] = np.linalg.lstsq(X, cash[itm], rcond=None)[0]
        ex = np.zeros(len(S), dtype=bool)
        ex[itm] = h[itm] >= X @ betas[n]                  # decide with the FIT
        cash[ex] = h[ex]                                  # keep REALISED cash flows
    return max(max(K - S[0, 0], 0), disc * cash.mean()), betas

def lsm_apply(S, K, r, dt, betas):
    """Apply a frozen exercise rule to fresh paths: low-biased estimator."""
    N = S.shape[1] - 1
    value, alive = np.zeros(len(S)), np.ones(len(S), dtype=bool)
    for n in range(1, N + 1):
        h = np.maximum(K - S[:, n], 0.0)
        ex = alive & (h > 0)
        if n < N:
            if n not in betas:
                continue
            ex &= h >= basis(S[:, n] / K, len(betas[n]) - 1) @ betas[n]
        value[ex] = np.exp(-r * dt * n) * h[ex]
        alive &= ~ex
    return value.mean(), value.std(ddof=1) / np.sqrt(len(S))

def crr(S0, K, r, sigma, T, N):
    """Binomial reference. N is also the number of exercise dates."""
    dt = T / N
    u = np.exp(sigma * np.sqrt(dt)); d = 1 / u
    p = (np.exp(r * dt) - d) / (u - d)
    j = np.arange(N + 1)
    V = np.maximum(K - S0 * u**j * d**(N - j), 0)
    for n in range(N - 1, -1, -1):
        j = np.arange(n + 1)
        V = np.maximum(K - S0 * u**j * d**(n - j),
                       np.exp(-r * dt) * (p * V[1:] + (1 - p) * V[:-1]))
    return V[0]

if __name__ == "__main__":
    S0, K, r, sigma, T, N, M = 36, 40, 0.06, 0.2, 1.0, 50, 100_000
    rng = np.random.default_rng(42)
    v_in, betas = lsm_fit(paths(S0, r, sigma, T, N, M, rng), K, r, T / N)
    v_out, se = lsm_apply(paths(S0, r, sigma, T, N, M, rng), K, r, T / N, betas)
    print(f"LSM in-sample     : {v_in:.4f}")
    print(f"LSM out-of-sample : {v_out:.4f}  (s.e. {se:.4f})")
    print(f"CRR tree (5000)   : {crr(S0, K, r, sigma, T, 5000):.4f}")
