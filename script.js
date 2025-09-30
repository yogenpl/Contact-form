document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Get form fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Get error elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validate name field
    function validateName() {
        const nameValue = nameInput.value.trim();
        
        if (nameValue === '') {
            showError(nameInput, nameError, 'Please enter your name');
            return false;
        } else if (nameValue.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters');
            return false;
        } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
            showError(nameInput, nameError, 'Name can only contain letters and spaces');
            return false;
        } else {
            showSuccess(nameInput, nameError);
            return true;
        }
    }
    
    // Validate email field
    function validateEmail() {
        const emailValue = emailInput.value.trim();
        
        if (emailValue === '') {
            showError(emailInput, emailError, 'Please enter your email address');
            return false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, emailError, 'Please enter a valid email address (e.g., example@domain.com)');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    }
    
    // Validate message field
    function validateMessage() {
        const messageValue = messageInput.value.trim();
        
        if (messageValue === '') {
            showError(messageInput, messageError, 'Please enter your message');
            return false;
        } else if (messageValue.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters');
            return false;
        } else if (messageValue.length > 500) {
            showError(messageInput, messageError, 'Message must be less than 500 characters');
            return false;
        } else {
            showSuccess(messageInput, messageError);
            return true;
        }
    }
    
    // Show error message and style
    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        input.classList.add('input-error');
        input.classList.remove('input-success');
        
        // Add shake animation for visual feedback
        input.classList.add('shake');
        setTimeout(() => {
            input.classList.remove('shake');
        }, 300);
    }
    
    // Show success state
    function showSuccess(input, errorElement) {
        errorElement.style.display = 'none';
        input.classList.remove('input-error');
        input.classList.add('input-success');
    }
    
    // Real-time validation on blur
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);
    
    // Optional: Real-time validation on input for immediate feedback
    nameInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            validateName();
        }
    });
    
    emailInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            validateEmail();
        }
    });
    
    messageInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            validateMessage();
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // If all valid, show success message
        if (isNameValid && isEmailValid && isMessageValid) {
            successMessage.style.display = 'block';
            
            // Hide the form temporarily
            form.style.opacity = '0.5';
            form.style.pointerEvents = 'none';
            
            // Reset form after delay
            setTimeout(function() {
                form.reset();
                
                // Remove success styling
                nameInput.classList.remove('input-success');
                emailInput.classList.remove('input-success');
                messageInput.classList.remove('input-success');
                
                // Restore form
                form.style.opacity = '1';
                form.style.pointerEvents = 'auto';
            }, 2000);
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                successMessage.style.display = 'none';
            }, 5000);
        } else {
            // If not valid, focus on first invalid field
            if (!isNameValid) {
                nameInput.focus();
            } else if (!isEmailValid) {
                emailInput.focus();
            } else if (!isMessageValid) {
                messageInput.focus();
            }
        }
    });
    
    // Reset form when page is refreshed
    window.addEventListener('beforeunload', function() {
        form.reset();
        nameInput.classList.remove('input-error', 'input-success');
        emailInput.classList.remove('input-error', 'input-success');
        messageInput.classList.remove('input-error', 'input-success');
        successMessage.style.display = 'none';
    });
});