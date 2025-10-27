// Utility functions for the quiz application

// Initialize localStorage with sample data if empty
function initializeApp() {
    if (!localStorage.getItem('tests')) {
        localStorage.setItem('tests', JSON.stringify([]));
    }
    if (!localStorage.getItem('testResults')) {
        localStorage.setItem('testResults', JSON.stringify([]));
    }
    if (!localStorage.getItem('bannedUsers')) {
        localStorage.setItem('bannedUsers', JSON.stringify([]));
    }
    if (!localStorage.getItem('registeredUsers')) {
        localStorage.setItem('registeredUsers', JSON.stringify([]));
    }
    if (!localStorage.getItem('completedTests')) {
        localStorage.setItem('completedTests', JSON.stringify({}));
    }
}

// Check if user is admin
function isAdmin() {
    return sessionStorage.getItem('isAdmin') === 'true';
}

// Check if user is logged in
function isLoggedIn() {
    return sessionStorage.getItem('currentUser') !== null;
}

// Handle login routing
function handleLoginRouting() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const isAdminUser = isAdmin();
    
    if (currentUser && isAdminUser) {
        // Admin user - redirect to admin dashboard
        window.location.href = 'admin-dashboard.html';
    } else if (currentUser && !isAdminUser) {
        // Regular user - redirect to test selection
        window.location.href = 'user-test-selection.html';
    }
}

// Call initialization
initializeApp();
