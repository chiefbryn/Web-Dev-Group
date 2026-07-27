<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile - Chief Alltechs Ventures</title>
    <link rel="stylesheet" href="css/styles.css">
    <style>
        html, body { height: 100%; margin: 0; }
        body { display: flex; flex-direction: column; min-height: 100vh; }
        footer { margin-top: auto; }
        .hidden { display: none !important; }
        .dashboard-container { max-width: 700px; margin: 40px auto; padding: 20px; background: #fff; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="nav-brand">Chief Alltechs Ventures</div>
        <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="contact.html">Contact</a></li>
            
            <li class="guest-only"><a href="login.html">Login / Register</a></li>
            
            <li class="auth-required hidden"><a href="admin-dashboard.html">Admin</a></li>
            <li class="auth-required hidden"><a href="member-dashboard.html" class="active">My Profile</a></li>
            <li class="auth-required hidden"><a href="#" onclick="logout()">Logout</a></li>
        </ul>
        <div class="hamburger" onclick="toggleMenu()">
            <span></span><span></span><span></span>
        </div>
    </nav>

    <div class="dashboard-container">
        <h2>My Member Profile</h2>
        <p>Welcome! You are logged in and can access member features.</p>
    </div>

    <footer>
        <p>Chief Alltechs Ventures. All rights reserved.</p>
    </footer>

    <script src="js/scripts.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (!currentUser) {
                window.location.href = 'login.html';
                return;
            }
            document.querySelectorAll('.guest-only').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.auth-required').forEach(el => el.classList.remove('hidden'));
        });
        function logout() { localStorage.removeItem('currentUser'); window.location.href = 'index.html'; }
    </script>
</body>
</html>