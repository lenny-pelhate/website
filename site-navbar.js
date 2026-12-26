(function () {
    if (document.getElementById("site-navbar")) return;

    const scriptUrl = document.currentScript
        ? new URL(document.currentScript.src)
        : new URL("./site-navbar.js", window.location.href);
    const baseUrl = new URL(".", scriptUrl);
    const pageUrl = name => new URL(name, baseUrl).href;

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = new URL("site-navbar.css", baseUrl).href;
    document.head.appendChild(css);
    document.body.classList.add("with-site-navbar");

    const nav = document.createElement("nav");
    nav.id = "site-navbar";
    nav.setAttribute("aria-label", "Website navigation");
    nav.innerHTML = `
        <div class="nav-inner">
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-links">Menu</button>
            <ul class="nav-links" id="site-nav-links">
                <li class="nav-item"><a class="nav-link" href="${pageUrl("index.html")}">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="${pageUrl("index.html")}#ProfessionalExperience">Professional Experience</a></li>
                <li class="nav-item"><a class="nav-link" href="${pageUrl("index.html")}#Education">Education</a></li>
                <li class="nav-item"><a class="nav-link" href="${pageUrl("index.html")}#Contact">Contact</a></li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Finance Studies &#9662;</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="${pageUrl("Black-Scholes_MC.html")}">Black-Scholes Monte Carlo</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("Greeks.html")}">Greeks</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("Exotic_options.html")}">Exotic Options</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("Structured_products.html")}">Structured Products</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("IR_models.html")}">Interest Rate Models</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("Volatility_models.html")}">Volatility Models</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("rate_product_pricing.html")}">Rates Products Pricing</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("math_tools.html")}">Mathematical Tools</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("notes_site_online.html")}">Additional Notes</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("longstaff_schwartz_simul.html")}">Longstaff–Schwartz</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("numerical_simulations.html")}">Numerical Simulations</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("interpolation.html")}">Curve Interpolation</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("credit_models.html")}">Credit Models</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("cash_and_carry.html")}">Cash-and-Carry</a></li>
                        <li class="dropdown-submenu">
                            <a class="dropdown-item" href="#">Other tools &#9656;</a>
                            <ul class="submenu">
                                <li><a class="dropdown-item" href="${pageUrl("interpolation.html")}">Interpolation</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("numerical_methods.html")}">PDEs</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("statistical_models.html")}">Statistical Models</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("sampling_techniques.html")}">Sampling</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("time_series.html")}">Time Series</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("ML_DL.html")}">ML, DL &amp; RL</a></li>
                                <li><a class="dropdown-item" href="${pageUrl("bash_command_lines.html")}">Bash Memo</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Resources &#9662;</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="${pageUrl("resources_MF.html")}">Market Finance</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("resources_FE.html")}">Financial Engineering</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("resources_CS.html")}">Computer Science</a></li>
                        <li><a class="dropdown-item" href="${pageUrl("resources_BT.html")}">Questions &amp; Brain Teasers</a></li>
                    </ul>
                </li>
            </ul>
        </div>
    `;
    document.body.prepend(nav);

    const toggle = nav.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll(".nav-item > a, .dropdown-submenu > a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (link.getAttribute("href") === "#") {
                event.preventDefault();
                link.parentElement.classList.toggle("open");
            }
        });
    });
})();
