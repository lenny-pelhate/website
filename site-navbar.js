(function () {
    if (document.getElementById("site-navbar")) return;

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/site-navbar.css";
    document.head.appendChild(css);
    document.body.classList.add("with-site-navbar");

    const nav = document.createElement("nav");
    nav.id = "site-navbar";
    nav.setAttribute("aria-label", "Website navigation");
    nav.innerHTML = `
        <div class="nav-inner">
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-links">Menu</button>
            <ul class="nav-links" id="site-nav-links">
                <li class="nav-item"><a class="nav-link" href="/index.html">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="/index.html#ProfessionalExperience">Professional Experience</a></li>
                <li class="nav-item"><a class="nav-link" href="/index.html#Education">Education</a></li>
                <li class="nav-item"><a class="nav-link" href="/index.html#Contact">Contact</a></li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Finance Studies &#9662;</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="/Black-Scholes_MC.html">Black-Scholes Monte Carlo</a></li>
                        <li><a class="dropdown-item" href="/Greeks.html">Greeks</a></li>
                        <li><a class="dropdown-item" href="/Exotic_options.html">Exotic Options</a></li>
                        <li><a class="dropdown-item" href="/Structured_products.html">Structured Products</a></li>
                        <li><a class="dropdown-item" href="/IR_models.html">Interest Rate Models</a></li>
                        <li><a class="dropdown-item" href="/Volatility_models.html">Volatility Models</a></li>
                        <li><a class="dropdown-item" href="/rate_product_pricing.html">Rates Products Pricing</a></li>
                        <li><a class="dropdown-item" href="/math_tools.html">Mathematical Tools</a></li>
                        <li><a class="dropdown-item" href="/notes_site_online.html">Additional Notes</a></li>
                        <li><a class="dropdown-item" href="/longstaff_schwartz_simul.html">Longstaff–Schwartz</a></li>
                        <li><a class="dropdown-item" href="/numerical_simulations.html">Numerical Simulations</a></li>
                        <li><a class="dropdown-item" href="/interpolation.html">Curve Interpolation</a></li>
                        <li><a class="dropdown-item" href="/credit_models.html">Credit Models</a></li>
                        <li class="dropdown-submenu">
                            <a class="dropdown-item" href="#">Other tools &#9656;</a>
                            <ul class="submenu">
                                <li><a class="dropdown-item" href="/interpolation.html">Interpolation</a></li>
                                <li><a class="dropdown-item" href="/numerical_methods.html">PDEs</a></li>
                                <li><a class="dropdown-item" href="/statistical_models.html">Statistical Models</a></li>
                                <li><a class="dropdown-item" href="/sampling_techniques.html">Sampling</a></li>
                                <li><a class="dropdown-item" href="/time_series.html">Time Series</a></li>
                                <li><a class="dropdown-item" href="/ML_DL.html">ML, DL &amp; RL</a></li>
                                <li><a class="dropdown-item" href="/bash_command_lines.html">Bash Memo</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Resources &#9662;</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="/resources_MF.html">Market Finance</a></li>
                        <li><a class="dropdown-item" href="/resources_FE.html">Financial Engineering</a></li>
                        <li><a class="dropdown-item" href="/resources_CS.html">Computer Science</a></li>
                        <li><a class="dropdown-item" href="/resources_BT.html">Questions &amp; Brain Teasers</a></li>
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
