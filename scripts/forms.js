// bespoke-forms.js
// Enquiry form handling: validation, accessible status messaging,
// inline success state or redirect to a confirmation page.
(function () {
    "use strict";

    const SENDING_MARKUP = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style="animation: spin 1s linear infinite;">
            <circle cx="8" cy="8" r="7" stroke="rgba(201,169,110,.3)" stroke-width="2" fill="none" />
            <path d="M8 1a7 7 0 0 1 7 7" stroke="#c9a96e" stroke-width="2" stroke-linecap="round" fill="none" />
        </svg>
        Sending…`;

    const SUCCESS_MARKUP = `
        <svg viewBox="0 0 14 14" fill="none" width="14" height="14" aria-hidden="true">
            <path d="M2 7l4 4 6-7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        Enquiry Sent`;

    const initForm = (form) => {
        const button = form.querySelector(".cf-submit");
        const status = form.querySelector("[data-form-status]");
        if (!button) return;

        const originalMarkup = button.innerHTML;

        const setStatus = (message, state) => {
            if (!status) return;
            status.textContent = message;
            if (state) status.dataset.state = state;
            else delete status.dataset.state;
        };

        const setBusy = (busy) => {
            button.toggleAttribute("aria-disabled", busy);
            button.style.pointerEvents = busy ? "none" : "";
            form.toggleAttribute("aria-busy", busy);
        };

        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            setBusy(true);
            button.innerHTML = SENDING_MARKUP;
            setStatus("Sending your enquiry…", "pending");

            try {
                // Demo transmission. Replace with your form endpoint.
                await new Promise((resolve) => setTimeout(resolve, 1400));

                const redirect = form.dataset.redirect;
                if (redirect) {
                    setStatus("Enquiry received. Redirecting…", "success");
                    window.location.assign(redirect);
                    return;
                }

                button.innerHTML = SUCCESS_MARKUP;
                button.style.borderColor = "rgba(201,169,110,.5)";
                setStatus("Thank you. Your enquiry has been received — we will reply within 48 hours.", "success");
                form.reset();
            } catch (error) {
                button.innerHTML = originalMarkup;
                setStatus("Something went wrong. Please write to contact@bespoke.com.", "error");
                console.error("BespokeForms: transmission failure.", error);
            } finally {
                setBusy(false);
            }
        });
    };

    const init = () => {
        document.querySelectorAll("form[data-enquiry-form]").forEach(initForm);
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
