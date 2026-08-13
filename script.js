// SaaS Pricing - JavaScript

// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {

    // Get all toggle buttons
    var toggleButtons = document.querySelectorAll(".toggle-button");

    // Get all price elements
    var priceElements = document.querySelectorAll(".price[data-monthly]");

    // Track the current billing period
    var currentPeriod = "monthly";

    // Loop through each toggle button and add a click handler
    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            // Get the period from the button's data attribute
            var selectedPeriod = button.getAttribute("data-period");

            // If clicking the same period, do nothing
            if (selectedPeriod === currentPeriod) {
                return;
            }

            // Update the current period
            currentPeriod = selectedPeriod;

            // Update button states
            toggleButtons.forEach(function (btn) {
                var isActive = btn.getAttribute("data-period") === currentPeriod;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", isActive.toString());
            });

            // Update all price displays
            priceElements.forEach(function (priceEl) {
                var monthlyPrice = priceEl.getAttribute("data-monthly");
                var yearlyPrice = priceEl.getAttribute("data-yearly");
                var amountEl = priceEl.querySelector(".amount");
                var periodEl = priceEl.querySelector(".period");

                if (currentPeriod === "yearly") {
                    // Show yearly price
                    amountEl.textContent = yearlyPrice;
                    if (periodEl) {
                        periodEl.textContent = "/year";
                    }
                } else {
                    // Show monthly price
                    amountEl.textContent = monthlyPrice;
                    if (periodEl) {
                        periodEl.textContent = "/month";
                    }
                }
            });
        });
    });
});
