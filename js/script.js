/* Paws for a Cause Arizona
   External JavaScript file.
   This function handles the help form submission. */

// Wait until the HTML document is fully loaded.
document.addEventListener("DOMContentLoaded", function () {

    // Find the help form and its message area by their unique IDs.
    const helpForm = document.getElementById("help-form");
    const formMessage = document.getElementById("form-message");

    // Only run the form function on a page that contains the help form.
    if (helpForm && formMessage) {

        // Respond when a visitor submits the form.
        helpForm.addEventListener("submit", function (event) {

            // Prevent the page from refreshing after submission.
            event.preventDefault();

            // Display a confirmation message for the visitor.
            formMessage.textContent =
                "Thank you for your interest in helping animals in Arizona! Your form has been completed.";

            // Clear the form fields after submission.
            helpForm.reset();
        });
    }
});