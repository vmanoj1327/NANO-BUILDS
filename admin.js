// Admin Portal Script

document.addEventListener('DOMContentLoaded', function() {
    // Check admin authentication
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    const username = localStorage.getItem('username');
    
    if (!isAdmin || username !== 'manoj') {
        alert('Access Denied! Admin privileges required.');
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Display admin name
    const adminName = document.getElementById('adminName');
    if (adminName) {
        adminName.textContent = 'Manoj (Admin)';
    }
});
