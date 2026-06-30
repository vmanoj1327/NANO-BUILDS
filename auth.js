// Authentication System
document.addEventListener('DOMContentLoaded', function() {
    try {
        const loginForm = document.getElementById('loginForm');
        const errorMessage = document.getElementById('errorMessage');
        
        // Only run on login page
        if (!loginForm) {
            return;
        }
        
        // Check if user is already logged in
        if (localStorage.getItem('isLoggedIn') === 'true') {
            setTimeout(function() {
                window.location.href = 'dashboard.html';
            }, 100);
            return;
        }
        
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            try {
                const username = document.getElementById('username').value.trim();
                const password = document.getElementById('password').value;
                
                // Validate credentials
                if (username === 'manoj' && password === 'manoj123') {
                    // Store login state
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('username', username);
                    localStorage.setItem('isAdmin', 'true'); // Set admin flag
                    
                    // Ask if user wants to go to admin portal or dashboard
                    const goToAdmin = confirm(t('auth.alert.login_success'));
                    if (goToAdmin) {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'dashboard.html';
                    }
                } else {
                    // Show error message
                    if (errorMessage) {
                        errorMessage.textContent = t('auth.error.invalid');
                        errorMessage.classList.add('show');
                        
                        // Hide error after 3 seconds
                        setTimeout(() => {
                            if (errorMessage) {
                                errorMessage.classList.remove('show');
                            }
                        }, 3000);
                    }
                }
            } catch (error) {
                console.error('Error in login:', error);
                if (errorMessage) {
                    errorMessage.textContent = t('auth.error.general');
                    errorMessage.classList.add('show');
                }
            }
        });
    } catch (error) {
        console.error('Error in auth.js:', error);
    }
});

// Logout function
function logout() {
    try {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Error in logout:', error);
        window.location.href = 'index.html';
    }
}
