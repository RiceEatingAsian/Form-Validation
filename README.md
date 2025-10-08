# Form-Validation
This project demonstrates client-side form validation for a typical user registration interface.

## Core Features

* **Validation on Submit:** Prevents the form from submitting if validation rules are not met.
* **Emptiness Check:** Ensures required fields (Name, Email, Password) are not empty.
* **Email Format Validation:** Uses a regular expression (Regex) to check for a valid email structure.
* **Password Matching:** Verifies that the "Password" and "Confirm Password" fields are identical.
* **Visual Feedback:** Displays specific error messages next to failed fields and highlights the corresponding input boxes using CSS.
* **No Libraries:** Built entirely with native browser capabilities (JavaScript DOM API).
* **Testing the Validation:**
    * Click the "Register" button without filling out fields to see emptiness errors.
    * Enter an incorrectly formatted email (e.g., `user@domain`) to trigger the format error.
    * Enter different values into the two password fields to see the matching error.


## Technologies Used

* **HTML5:** Structure of the registration form.
* **CSS3:** Styling and visual indication of error/success states.
* **JavaScript (ES6):** The core validation logic, event handling, and DOM manipulation.

**Testing the Validation:**
    * Click the "Register" button without filling out fields to see emptiness errors.
    * Enter an incorrectly formatted email (e.g., `user@domain`) to trigger the format error.
    * Enter different values into the two password fields to see the matching error.

## Project Files

| File | Purpose |
| :--- | :--- |
| `index.html` | Defines the registration form elements and error message placeholders. |
| `style.css` | Styles the form and provides visual cues for error (`.error`) and success (`.success`) states. |
| `script.js` | Contains the `validateInputs()` function, the Regex for email checking, and the form submission event listener. |

---
