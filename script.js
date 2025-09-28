// Landing Page Interactive Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all interactive elements
    const signUpBtn = document.querySelector('.primary-btn');
    const googleBtn = document.querySelector('.social-left');
    const facebookBtn = document.querySelector('.social-right');
    const loginLink = document.querySelector('.login-hint');
    const inputFields = document.querySelectorAll('.input');
    
    // Add click animation to sign up button
    signUpBtn.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(0.95)';
        this.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        // Simulate form submission
        handleSignUp();
    });
    
    // Google login button
    googleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(0.9)';
        this.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        handleGoogleLogin();
    });
    
    // Facebook login button
    facebookBtn.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(0.9)';
        this.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        handleFacebookLogin();
    });
    
    // Login link functionality
    loginLink.addEventListener('click', function(e) {
        e.preventDefault();
        handleLoginRedirect();
    });
    
    // Input field interactions
    inputFields.forEach(input => {
        const inputElement = input.querySelector('.input-label');
        
        // Add focus effect
        input.addEventListener('click', function() {
            this.style.border = '2px solid #7478E9';
            this.style.boxShadow = '0 0 10px rgba(116, 120, 233, 0.3)';
        });
        
        // Remove focus effect when clicking outside
        document.addEventListener('click', function(e) {
            if (!input.contains(e.target)) {
                input.style.border = 'none';
                input.style.boxShadow = 'none';
            }
        });
    });
    
    // Form validation and submission
    function handleSignUp() {
        console.log('Sign Up clicked');
        
        // Get form data (in a real app, you'd collect actual input values)
        const formData = {
            fullName: 'User Name',
            email: 'user@example.com',
            password: 'password123'
        };
        
        // Simulate API call
        showLoadingState();
        
        setTimeout(() => {
            hideLoadingState();
            showSuccessMessage();
        }, 2000);
    }
    
    function handleGoogleLogin() {
        console.log('Google Login clicked');
        showLoadingState();
        
        setTimeout(() => {
            hideLoadingState();
            alert('Google login would be implemented here');
        }, 1500);
    }
    
    function handleFacebookLogin() {
        console.log('Facebook Login clicked');
        showLoadingState();
        
        setTimeout(() => {
            hideLoadingState();
            alert('Facebook login would be implemented here');
        }, 1500);
    }
    
    function handleLoginRedirect() {
        console.log('Login redirect clicked');
        alert('Redirecting to login page...');
        // In a real app, you'd redirect to login page
        // window.location.href = '/login';
    }
    
    function showLoadingState() {
        const btn = document.querySelector('.primary-btn');
        const originalText = btn.querySelector('.btn-text').textContent;
        
        btn.querySelector('.btn-text').textContent = 'Loading...';
        btn.style.opacity = '0.7';
        btn.style.cursor = 'not-allowed';
        
        // Store original text for restoration
        btn.dataset.originalText = originalText;
    }
    
    function hideLoadingState() {
        const btn = document.querySelector('.primary-btn');
        const originalText = btn.dataset.originalText;
        
        btn.querySelector('.btn-text').textContent = originalText;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
    }
    
    function showSuccessMessage() {
        // Create success message element
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <div class="success-content">
                <h3>Success!</h3>
                <p>Your account has been created successfully.</p>
                <button onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;
        
        document.body.appendChild(successMsg);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (successMsg.parentElement) {
                successMsg.remove();
            }
        }, 5000);
    }
    
    // Add hover effects to all interactive elements
    const interactiveElements = [signUpBtn, googleBtn, facebookBtn, loginLink];
    
    interactiveElements.forEach(element => {
        if (element) {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.transition = 'transform 0.2s ease';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        }
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.classList.contains('input')) {
            signUpBtn.click();
        }
    });
    
    console.log('Landing page interactive functionality loaded successfully!');
});
