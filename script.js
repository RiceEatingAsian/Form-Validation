document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const successMessage = document.getElementById('successMessage');

    // Function to display an error message
    const setError = (element, message) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');

        errorDisplay.textContent = message;
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
    };

    // Function to clear an error message
    const clearError = (element) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');

        errorDisplay.textContent = '';
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
    };

    // Main validation function
    const validateInputs = () => {
        let isValid = true;

        // 1. Get trimmed values
        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;
        const confirmPasswordValue = confirmPasswordInput.value;

        // Reset success message
        successMessage.textContent = '';

        // --- 2. Validation Checks ---

        // Name Validation (Emptiness)
        if (nameValue === '') {
            setError(nameInput, 'Full Name is required.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Email Validation (Emptiness and Format)
        if (emailValue === '') {
            setError(emailInput, 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(emailInput, 'Provide a valid email address.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Password Validation (Emptiness)
        if (passwordValue === '') {
            setError(passwordInput, 'Password is required.');
            isValid = false;
        } else {
            clearError(passwordInput);
        }

        // Confirm Password Validation (Emptiness and Matching)
        if (confirmPasswordValue === '') {
            setError(confirmPasswordInput, 'Confirm your password.');
            isValid = false;
        } else if (confirmPasswordValue !== passwordValue) {
            setError(confirmPasswordInput, 'Passwords do not match.');
            isValid = false;
        } else {
            clearError(confirmPasswordInput);
        }
        
        return isValid;
    };

    // Helper function for email format check using a simple Regex
    const isValidEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    // Event Listener for Form Submission
    form.addEventListener('submit', (e) => {
        // Prevent default form submission
        e.preventDefault();

        // Run all validation checks
        if (validateInputs()) {
            // If validation passes, simulate successful registration
            successMessage.textContent = 'Registration successful! Form will not submit (demo).';
            form.reset(); // Clear the form fields
            
            // Optionally, remove all 'success' classes after a short delay
            setTimeout(() => {
                document.querySelectorAll('.form-group').forEach(group => group.classList.remove('success'));
                successMessage.textContent = '';
            }, 3000);
        }
    });

    // Optional: Validate inputs on blur (when user leaves the field)
    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
        input.addEventListener('blur', () => {
            validateInputs();
        });
    });
});