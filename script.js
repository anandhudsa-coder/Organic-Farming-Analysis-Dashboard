// ============================================
// LOGIN CREDENTIALS
// ============================================
const VALID_CREDENTIALS = {
    username: 'admin',
    password: 'password123'
};

// ============================================
// LOGIN FUNCTIONS
// ============================================

function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorElement = document.getElementById('loginError');

    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
        errorElement.style.display = 'none';
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        showDashboard(username);
    } else {
        errorElement.style.display = 'flex';
        document.getElementById('password').value = '';
        document.getElementById('username').focus();
    }

    return false;
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        eyeIcon.className = 'fas fa-eye';
    }
}

function showDashboard(username) {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
    document.getElementById('displayUsername').textContent = username.charAt(0).toUpperCase() + username.slice(1);
    
    // Create donut chart after dashboard is shown
    createDonutChart();
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('loginError').style.display = 'none';
}

// ============================================
// DONUT CHART
// ============================================
let donutChartInstance = null;

function createDonutChart() {
    const ctx = document.getElementById('healthDonutChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (donutChartInstance) {
        donutChartInstance.destroy();
    }

    donutChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Healthy', 'Warning', 'Critical'],
            datasets: [{
                data: [60, 25, 15],
                backgroundColor: ['#2E7D32', '#FF8F00', '#E53935'],
                borderColor: '#FFFFFF',
                borderWidth: 3,
                hoverOffset: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false // We show custom legend in HTML
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.label || '';
                            let value = context.parsed || 0;
                            return label + ': ' + value + '%';
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 1500
            }
        }
    });
}

// ============================================
// AUTO-LOGIN CHECK
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const username = localStorage.getItem('username');
    
    if (isLoggedIn === 'true' && username) {
        showDashboard(username);
    } else {
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('dashboardPage').style.display = 'none';
    }
});

// ============================================
// KEYBOARD SHORTCUT: Press Enter to login
// ============================================
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const loginForm = document.getElementById('loginForm');
        if (loginForm && document.getElementById('loginPage').style.display !== 'none') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    }
});