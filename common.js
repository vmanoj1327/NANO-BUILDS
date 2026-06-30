// Common JavaScript Functions

// Initialize notification styles
(function() {
    if (document.head) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
})();

// Check authentication on page load
(function() {
    'use strict';
    
    // Prevent multiple initializations
    if (window.__pageInitialized) {
        return;
    }
    window.__pageInitialized = true;
    
    function initPage() {
        try {
            // Skip auth check on login page
            const currentPage = window.location.pathname.split('/').pop() || window.location.href.split('/').pop() || '';
            const href = window.location.href.toLowerCase();
            const isLoginPage = currentPage === 'index.html' || 
                               currentPage === '' || 
                               currentPage.includes('index.html') || 
                               href.endsWith('/') ||
                               href.includes('index.html');
            
            if (isLoginPage) {
                // On login page, just initialize language if available
                setTimeout(function() {
                    if (typeof initializeLanguage === 'function') {
                        initializeLanguage();
                    }
                }, 100);
                return;
            }
            
            // Check if user is logged in
            const isLoggedIn = localStorage.getItem('isLoggedIn');
            if (isLoggedIn !== 'true') {
                // Prevent redirect loop
                const redirectKey = 'redirect_attempt_' + Date.now();
                const lastRedirect = sessionStorage.getItem('last_redirect');
                const now = Date.now();
                
                if (!lastRedirect || (now - parseInt(lastRedirect)) > 1000) {
                    sessionStorage.setItem('last_redirect', now.toString());
                    window.location.href = 'index.html';
                }
                return;
            }
            
            // Clear redirect flag on successful load
            sessionStorage.removeItem('last_redirect');
            
            // Display username
            const username = localStorage.getItem('username') || 'User';
            const usernameDisplay = document.getElementById('usernameDisplay');
            if (usernameDisplay) {
                usernameDisplay.textContent = username;
            }
            
            // Show admin link if user is admin
            const isAdmin = localStorage.getItem('isAdmin') === 'true';
            if (isAdmin && username === 'manoj') {
                const adminLink = document.getElementById('adminLink');
                if (adminLink) {
                    adminLink.style.display = 'block';
                }
            }
            
            // Initialize language if function exists
            setTimeout(function() {
                if (typeof initializeLanguage === 'function') {
                    initializeLanguage();
                }
            }, 100);
        } catch (error) {
            console.error('Error in common.js:', error);
        }
    }
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPage);
    } else {
        initPage();
    }
})();

// Download function for images
function downloadImage(imageUrl, filename) {
    try {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification('Image downloaded successfully!', 'success');
    } catch (error) {
        showNotification('Error downloading image. Please try again.', 'error');
        console.error('Download error:', error);
    }
}

// Download function for PDF
function downloadPDF(content, filename) {
    try {
        // This would typically use a PDF generation library
        // For demo purposes, we'll create a simple text file
        const blob = new Blob([content], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        // Clean up the object URL after a delay
        setTimeout(() => URL.revokeObjectURL(link.href), 100);
        showNotification('File downloaded successfully!', 'success');
    } catch (error) {
        showNotification('Error downloading file. Please try again.', 'error');
        console.error('Download error:', error);
    }
}

// Show loading spinner
function showLoader(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '<div class="loader"></div>';
    }
}

// Hide loading spinner
function hideLoader(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
    }
}

// Format currency (Indian Rupees)
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Generate placeholder image (for demo purposes)
function generatePlaceholderImage(width = 800, height = 600, text = 'Generated Design') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add some design elements
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * height / 5);
        ctx.lineTo(width, i * height / 5);
        ctx.stroke();
    }
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(i * width / 5, 0);
        ctx.lineTo(i * width / 5, height);
        ctx.stroke();
    }
    
    // Text with shadow
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = 'white';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(text, width / 2, height / 2);
    
    // Subtitle
    ctx.shadowBlur = 5;
    ctx.font = '18px Arial';
    ctx.fillText('AI Generated Design', width / 2, height / 2 + 40);
    
    return canvas.toDataURL('image/png');
}

// Show notification
function showNotification(message, type = 'success') {
    if (!document.body) return;
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}
