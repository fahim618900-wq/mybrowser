// DOM elements
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const showLoginBtn = document.getElementById('showLogin');
const showSignupBtn = document.getElementById('showSignup');
const closeModalBtns = document.querySelectorAll('.close-modal');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const dashboard = document.getElementById('dashboard');
const logoutBtn = document.getElementById('logoutBtn');
const notification = document.getElementById('notification');
const notificationMessage = document.getElementById('notificationMessage');
const heroSignupBtn = document.getElementById('heroSignup');
const showLoginPassword = document.getElementById('showLoginPassword');
const showSignupPassword = document.getElementById('showSignupPassword');
const signupPassword = document.getElementById('signupPassword');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// টেম্পোরারি ইউজার ডেটা স্টোরেজ (একটি রিয়েল অ্যাপে এটা ব্যাকএন্ডে থাকবে)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// ইভেন্ট লিসেনার
document.addEventListener('DOMContentLoaded', () => {
    // যদি কোনো ইউজার লগইন করা থাকে, ড্যাশবোর্ড দেখাও
    if (currentUser) {
        showDashboard();
    }
    
    // নেভিগেশন মেনু টগল
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // লগইন মডাল দেখাও
    showLoginBtn.addEventListener('click', () => {
        showModal(loginModal);
        navLinks.classList.remove('active');
    });
    
    // সাইনআপ মডাল দেখাও
    showSignupBtn.addEventListener('click', () => {
        showModal(signupModal);
        navLinks.classList.remove('active');
    });
    
    heroSignupBtn.addEventListener('click', () => {
        showModal(signupModal);
    });
    
    // মডাল বন্ধ করা
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            hideModal(loginModal);
            hideModal(signupModal);
        });
    });
    
    // মডালের বাইরে ক্লিক করলে বন্ধ হোক
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) hideModal(loginModal);
        if (e.target === signupModal) hideModal(signupModal);
    });
    
    // ফর্ম সুইচ করা
    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        hideModal(loginModal);
        showModal(signupModal);
    });
    
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        hideModal(signupModal);
        showModal(loginModal);
    });
    
    // লগইন ফর্ম সাবমিশন
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });
    
    // সাইনআপ ফর্ম সাবমিশন
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSignup();
    });
    
    // পাসওয়ার্ড দেখানো/লুকানো
    showLoginPassword.addEventListener('click', () => {
        togglePasswordVisibility('loginPassword', showLoginPassword);
    });
    
    showSignupPassword.addEventListener('click', () => {
        togglePasswordVisibility('signupPassword', showSignupPassword);
    });
    
    // পাসওয়ার্ড শক্তি চেক
    signupPassword.addEventListener('input', checkPasswordStrength);
    
    // লগআউট
    logoutBtn.addEventListener('click', handleLogout);
});

// ফাংশন ডেফিনিশন
function showModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // স্ক্রল বন্ধ
}

function hideModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // স্ক্রল অন
}

function togglePasswordVisibility(passwordFieldId, toggleBtn) {
    const passwordField = document.getElementById(passwordFieldId);
    const icon = toggleBtn.querySelector('i');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function checkPasswordStrength() {
    const password = signupPassword.value;
    let strength = 0;
    let strengthPercent = 0;
    
    // পাসওয়ার্ড শক্তি লজিক
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;
    
    // শক্তির শতাংশ
    strengthPercent = (strength / 5) * 100;
    
    // শক্তি বার আপডেট
    const strengthBarInner = strengthBar;
    strengthBarInner.style.width = `${strengthPercent}%`;
    
    // শক্তির টেক্সট এবং কালার আপডেট
    let strengthLevel = '';
    let color = '#e74c3c'; // লাল
    
    if (strengthPercent <= 20) {
        strengthLevel = 'খুব দুর্বল';
    } else if (strengthPercent <= 40) {
        strengthLevel = 'দুর্বল';
        color = '#e67e22'; // কমলা
    } else if (strengthPercent <= 60) {
        strengthLevel = 'মধ্যম';
        color = '#f1c40f'; // হলুদ
    } else if (strengthPercent <= 80) {
        strengthLevel = 'শক্তিশালী';
        color = '#2ecc71'; // সবুজ
    } else {
        strengthLevel = 'খুব শক্তিশালী';
        color = '#27ae60'; // গাঢ় সবুজ
    }
    
    strengthBarInner.style.backgroundColor = color;
    strengthText.textContent = `পাসওয়ার্ড শক্তি: ${strengthLevel}`;
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // ভ্যালিডেশন
    if (!email || !password) {
        showNotification('দয়া করে সব তথ্য পূরণ করুন', 'error');
        return;
    }
    
    // ইউজার খোঁজা
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = {
            name: `${user.firstName} ${user.lastName}`,
            email: user.email
        };
        
        // লগইন তথ্য স্টোরেজে সেভ করা
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        }
        
        // ড্যাশবোর্ড দেখানো
        showDashboard();
        hideModal(loginModal);
        showNotification('সফলভাবে লগইন করা হয়েছে!', 'success');
    } else {
        showNotification('ইমেইল বা পাসওয়ার্ড ভুল', 'error');
    }
}

function handleSignup() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const phone = document.getElementById('phone').value;
    const terms = document.getElementById('terms').checked;
    
    // ভ্যালিডেশন
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showNotification('দয়া করে সব প্রয়োজনীয় তথ্য পূরণ করুন', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('আপনাকে সেবার শর্তাবলী মেনে চলতে হবে', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('পাসওয়ার্ড মিলছে না', 'error');
        return;
    }
    
    // ইমেইল চেক করা
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('এই ইমেইল দিয়ে আগেই রেজিস্ট্রেশন করা হয়েছে', 'error');
        return;
    }
    
    // নতুন ইউজার তৈরি
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        phone,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // অটো লগইন
    currentUser = {
        name: `${firstName} ${lastName}`,
        email: email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // ড্যাশবোর্ড দেখানো
    showDashboard();
    hideModal(signupModal);
    showNotification('সফলভাবে অ্যাকাউন্ট তৈরি হয়েছে!', 'success');
}

function showDashboard() {
    // লগইন/সাইনআপ বাটন লুকানো
    document.querySelector('.navbar').style.display = 'none';
    document.querySelector('.hero').style.display = 'none';
    
    // ড্যাশবোর্ড দেখানো
    dashboard.style.display = 'block';
    
    // ইউজারের নাম দেখানো
    if (currentUser) {
        document.getElementById('dashboardUserName').textContent = currentUser.name;
        document.getElementById('welcomeMessage').textContent = `${currentUser.name}, আপনার ড্যাশবোর্ডে স্বাগতম!`;
    }
}

function handleLogout() {
    // কনফার্মেশন
    if (confirm('আপনি কি লগআউট করতে চান?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        
        // ড্যাশবোর্ড লুকানো
        dashboard.style.display = 'none';
        
        // নেভবার এবং হিরো দেখানো
        document.querySelector('.navbar').style.display = 'block';
        document.querySelector('.hero').style.display = 'block';
        
        showNotification('সফলভাবে লগআউট করা হয়েছে', 'success');
    }
}

function showNotification(message, type = 'success') {
    notificationMessage.textContent = message;
    
    // টাইপ অনুযায়ী কালার
    if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    } else if (type === 'warning') {
        notification.style.backgroundColor = '#f39c12';
    } else {
        notification.style.backgroundColor = '#2ecc71';
    }
    
    notification.classList.add('show');
    
    // ৩ সেকেন্ড পর নোটিফিকেশন লুকানো
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// উদাহরণ ইউজার ডেটা (ঐচ্ছিক)
function addExampleUsers() {
    if (users.length === 0) {
        users = [
            {
                id: 1,
                firstName: 'আব্দুল',
                lastName: 'করিম',
                email: 'user@example.com',
                password: 'password123',
                phone: '01712345678',
                createdAt: '2023-01-01'
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// পেজ লোড হলে উদাহরণ ইউজার যোগ করুন
addExampleUsers();
