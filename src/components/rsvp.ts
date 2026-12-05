import "../styles/main.css";
import "../styles/rsvp.css";
const FORM_SUBMIT_URL = "https://script.google.com/macros/s/AKfycbwqXN-46_fHjCdPeXHBHOPe_ezDfYrb9t2fz6lOb6TUNeQ4KSCDrxXTeXgpC1-cedg0rw/exec";


let timeoutId: number | undefined;

function clearRSVPTimeout(): void {
    if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
        timeoutId = undefined;
    }
}
export function initRSVP(): void {
    const form = document.getElementById("rsvpForm") as HTMLFormElement;
    const submitButton = document.getElementById("submitButton") as HTMLButtonElement;
    const message = document.getElementById("rsvpMessage")!;
    const successMessage = document.getElementById("successMessage")!;
    form.action = FORM_SUBMIT_URL;


    form.addEventListener("submit", (event: SubmitEvent) => {

        if (!validateRSVP()) {
            event.preventDefault();
            return;
        }

        clearRSVPTimeout();
        const emailInput = form.querySelector<HTMLInputElement>(
            'input[type="email"]'
        );

        if (emailInput) {
            emailInput.value = emailInput.value.trim().toLowerCase();
        }

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";
        message.textContent = "Sending your RSVP...";

        if (timeoutId !== undefined) {
            window.clearTimeout(timeoutId);
        }

        timeoutId = window.setTimeout(() => {
            message.textContent =
                "This is taking longer than expected. Please try again.";

            submitButton.disabled = false;
            submitButton.textContent = "Submit RSVP";
            timeoutId = undefined;
        }, 15000);
    });

    window.addEventListener("message", (event: MessageEvent) => {
        console.log('message', event);
        if (
            !event.origin.endsWith("script.googleusercontent.com")
        ) {
            return;
        }

        if (
            !event.data ||
            typeof event.data.success !== "boolean"
        ) {
            return;
        }

        clearRSVPTimeout();

        if (event.data.success) {
            form.hidden = true;
            successMessage.hidden = false;
        } else {
            message.textContent =
                "Something went wrong. Please try again.";

            submitButton.disabled = false;
            submitButton.textContent = "Submit RSVP";
        }
    });

    function validateRSVP(): boolean {
        // Remove previous errors
        form.querySelectorAll(".validation-error").forEach(error => {
            error.remove();
        });

        form.querySelectorAll(".invalid").forEach(field => {
            field.classList.remove("invalid");
        });

        const invalidFields = form.querySelectorAll<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >(":invalid");

        if (invalidFields.length === 0) {
            return true;
        }

        const processedRadioGroups = new Set<string>();

        invalidFields.forEach(field => {
            // Handle radio buttons as one group
            if (field instanceof HTMLInputElement && field.type === "radio") {
                if (processedRadioGroups.has(field.name)) return;

                processedRadioGroups.add(field.name);

                const radioGroup = form.querySelectorAll<HTMLInputElement>(
                    `input[type="radio"][name="${CSS.escape(field.name)}"]`
                );

                radioGroup.forEach(radio => {
                    radio.classList.add("invalid");
                });

                const error = document.createElement("span");
                error.className = "validation-error";
                error.textContent = field.validationMessage;

                radioGroup[radioGroup.length - 1]
                    ?.closest(".form-group")
                    ?.appendChild(error);

                return;
            }

            field.classList.add("invalid");

            const error = document.createElement("span");
            error.className = "validation-error";
            error.textContent = field.validationMessage;

            field.closest(".form-group")?.appendChild(error);
        });

        invalidFields[0].focus();

        return false;
    }
}


export function resetRSVP(): void {
    clearRSVPTimeout();
    const form = document.getElementById("rsvpForm") as HTMLFormElement | null;

    if (!form) return;

    // Reset all input fields, radio buttons and checkboxes
    form.reset();

    // Remove validation errors
    form.querySelectorAll(".validation-error").forEach(error => {
        error.remove();
    });

    form.querySelectorAll(".invalid").forEach(field => {
        field.classList.remove("invalid");
    });

    // Reset submit button
    const submitButton = document.getElementById("submitButton") as HTMLButtonElement;
    submitButton.disabled = false;
    submitButton.textContent = "Submit RSVP";

    // Clear messages
    const message = document.getElementById("rsvpMessage");
    if (message) message.textContent = "";

}


