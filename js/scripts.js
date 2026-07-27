// Hamburger menu toggle for mobile navigation
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Run navigation check on every page load
document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
});

// Dynamically show/hide nav items based on authentication status
function updateNavigation() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const authElements = document.querySelectorAll('.auth-required');
    const guestElements = document.querySelectorAll('.guest-only');

    authElements.forEach(el => {
        if (isLoggedIn) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });

    guestElements.forEach(el => {
        if (!isLoggedIn) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });
}

// ==========================================
// AUTHENTICATION & USER MANAGEMENT
// ==========================================

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const errorDiv = document.getElementById('loginError');

    errorDiv.textContent = '';

    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const foundUser = users.find(u => u.username === username && u.password === password);

    if ((username === 'admin' && password === 'admin123') || foundUser) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', username);
        window.location.href = 'admin-dashboard.html';
    } else {
        errorDiv.textContent = 'Invalid username or password. (Hint: admin / admin123)';
    }
    return false;
}

function handleRegister(event) {
    event.preventDefault();
    const fullName = document.getElementById('regFullName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirmPassword = document.getElementById('regConfirmPassword').value.trim();
    const errorDiv = document.getElementById('registerError');
    const successDiv = document.getElementById('registerSuccess');

    errorDiv.textContent = '';
    successDiv.textContent = '';

    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match.';
        return false;
    }

    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    if (users.some(u => u.username === username)) {
        errorDiv.textContent = 'Username already exists.';
        return false;
    }

    users.push({ fullName, username, email, password });
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    successDiv.textContent = 'Registration successful! Redirecting to login...';
    setTimeout(() => {
        showLogin();
    }, 1500);
    return false;
}

function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}


// ==========================================
// ADMIN DASHBOARD & PRODUCT INVENTORY
// ==========================================

let products = JSON.parse(localStorage.getItem('productsList')) || [];

function saveProduct(event) {
    event.preventDefault();
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const brand = document.getElementById('productBrand').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const description = document.getElementById('productDescription').value.trim();

    if (id) {
        const index = products.findIndex(p => p.id == id);
        if (index !== -1) {
            products[index] = { id: Number(id), name, category, brand, price, quantity, description };
        }
    } else {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, category, brand, price, quantity, description });
    }

    localStorage.setItem('productsList', JSON.stringify(products));
    resetForm();
    retrieveAllRecords();
    return false;
}

function retrieveAllRecords() {
    const tbody = document.getElementById('productsTableBody');
    const noRecords = document.getElementById('noRecords');
    tbody.innerHTML = '';

    if (products.length === 0) {
        noRecords.style.display = 'block';
        return;
    }

    noRecords.style.display = 'none';
    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.id}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.name}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.category}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.brand || '-'}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.price.toFixed(2)}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.quantity}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                <button onclick="editProduct(${p.id})" style="padding: 6px 12px; background: #0056b3; color: white; border: none; border-radius: 4px; cursor: pointer; margin-right: 5px;">Edit</button>
                <button onclick="deleteProduct(${p.id})" style="padding: 6px 12px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editProduct(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;

    document.getElementById('productId').value = p.id;
    document.getElementById('productName').value = p.name;
    document.getElementById('productCategory').value = p.category;
    document.getElementById('productBrand').value = p.brand;
    document.getElementById('productPrice').value = p.price;
    document.getElementById('productQuantity').value = p.quantity;
    document.getElementById('productDescription').value = p.description;

    document.getElementById('formTitle').textContent = 'Edit Product Record';
    document.getElementById('saveBtn').textContent = 'Update Record';
    document.getElementById('cancelBtn').style.display = 'inline-block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product record?')) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('productsList', JSON.stringify(products));
        retrieveAllRecords();
    }
}

function resetForm() {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('formTitle').textContent = 'Add New Product';
    document.getElementById('saveBtn').textContent = 'Add Record';
    document.getElementById('cancelBtn').style.display = 'none';
}

function searchRecords() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const tbody = document.getElementById('productsTableBody');
    const noRecords = document.getElementById('noRecords');
    tbody.innerHTML = '';

    const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));

    if (filtered.length === 0) {
        noRecords.style.display = 'block';
        return;
    }

    noRecords.style.display = 'none';
    filtered.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.id}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.name}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.category}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.brand || '-'}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.price.toFixed(2)}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">${p.quantity}</td>
            <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                <button onclick="editProduct(${p.id})" style="padding: 6px 12px; background: #0056b3; color: white; border: none; border-radius: 4px; cursor: pointer; margin-right: 5px;">Edit</button>
                <button onclick="deleteProduct(${p.id})" style="padding: 6px 12px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}