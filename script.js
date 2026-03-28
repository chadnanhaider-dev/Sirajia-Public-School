document.addEventListener('DOMContentLoaded', () => {
    // ==================== LOGIN & AUTHENTICATION ====================
    
    // Demo credentials
    const demoAccount = {
        email: 'admin@school.com',
        password: 'password123'
    };

    // Get stored users or initialize
    let storedUsers = JSON.parse(localStorage.getItem('schoolUsers')) || [];

    // LOGIN FORM HANDLING
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // Validate demo account
            if (email === demoAccount.email && password === demoAccount.password) {
                loginSuccess(email);
                return;
            }

            // Validate stored users
            const user = storedUsers.find(u => u.email === email && u.password === password);
            if (user) {
                loginSuccess(email);
                return;
            }

            alert('Invalid email or password!');
        });
    }

    // PASSWORD TOGGLE
    if (passwordToggle) {
        passwordToggle.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            passwordToggle.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // SIGNUP FORM HANDLING
    const signupForm = document.getElementById('signupForm');
    const signupNameInput = document.getElementById('signup-name');
    const signupEmailInput = document.getElementById('signup-email');
    const signupPasswordInput = document.getElementById('signup-password');
    const signupConfirmInput = document.getElementById('signup-confirm');

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = signupNameInput.value.trim();
            const email = signupEmailInput.value.trim();
            const password = signupPasswordInput.value;
            const confirmPassword = signupConfirmInput.value;

            // Validation
            if (!name || !email || !password || !confirmPassword) {
                alert('All fields are required!');
                return;
            }

            if (password.length < 6) {
                alert('Password must be at least 6 characters!');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            // Check duplicate email
            if (storedUsers.some(u => u.email === email)) {
                alert('Email already exists!');
                return;
            }

            // Add new user
            storedUsers.push({ name, email, password });
            localStorage.setItem('schoolUsers', JSON.stringify(storedUsers));

            alert('Account created successfully! Logging in...');
            signupForm.reset();
            loginSuccess(email);
        });
    }

    // TOGGLE BETWEEN LOGIN & SIGNUP
    const toggleToSignup = document.getElementById('toggleToSignup');
    const toggleToLogin = document.getElementById('toggleToLogin');
    const toggleLoginText = document.getElementById('toggleLoginText');
    const toggleSignupText = document.getElementById('toggleSignupText');
    const loginFormEl = document.querySelector('.login-form');
    const signupFormEl = document.querySelector('.signup-form');

    if (toggleToSignup) {
        toggleToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginFormEl.style.display = 'none';
            signupFormEl.style.display = 'block';
            toggleLoginText.style.display = 'none';
            toggleSignupText.style.display = 'block';
        });
    }

    if (toggleToLogin) {
        toggleToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            loginFormEl.style.display = 'block';
            signupFormEl.style.display = 'none';
            toggleLoginText.style.display = 'block';
            toggleSignupText.style.display = 'none';
        });
    }

    // SIGNUP PASSWORD TOGGLE
    const signupPasswordToggle = document.getElementById('signupPasswordToggle');
    if (signupPasswordToggle) {
        signupPasswordToggle.addEventListener('click', () => {
            const type = signupPasswordInput.type === 'password' ? 'text' : 'password';
            signupPasswordInput.type = type;
            signupPasswordToggle.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    const signupConfirmToggle = document.getElementById('signupConfirmToggle');
    if (signupConfirmToggle) {
        signupConfirmToggle.addEventListener('click', () => {
            const type = signupConfirmInput.type === 'password' ? 'text' : 'password';
            signupConfirmInput.type = type;
            signupConfirmToggle.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // LOGIN SUCCESS HANDLER
    function loginSuccess(email) {
        const loginContainer = document.getElementById('loginContainer');
        const appWrapper = document.getElementById('appWrapper');
        const userName = document.getElementById('userName');

        // Get user name
        const user = storedUsers.find(u => u.email === email);
        const displayName = user ? user.name.split(' ')[0] : 'Admin';

        userName.textContent = displayName;

        // Save current user to localStorage
        localStorage.setItem('currentUser', JSON.stringify({ email, name: displayName }));

        // Hide login, show app
        loginContainer.style.display = 'none';
        appWrapper.style.display = 'block';

        // Reset form
        emailInput.value = '';
        passwordInput.value = '';
    }

    // LOGOUT HANDLER
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('currentUser');
                const loginContainer = document.getElementById('loginContainer');
                const appWrapper = document.getElementById('appWrapper');
                loginContainer.style.display = 'block';
                appWrapper.style.display = 'none';
                emailInput.value = '';
                passwordInput.value = '';
            }
        });
    }

    // MANUAL LOGIN ENFORCED (Auto-login removed)

    // ==================== NAVIGATION ====================
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section-content');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            button.classList.add('active');

            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // ==================== FORM SUBMISSION ====================
    const forms = document.querySelectorAll('.data-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Saving...';
            submitBtn.style.opacity = '0.8';

            setTimeout(() => {
                alert('Data saved successfully! 🎉');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = '1';
            }, 800);
        });
    });

    // ==================== VIEW BUTTONS ====================
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
        });
    });

    // ==================== REPORT MODAL FUNCTIONS ====================
    window.openReportModal = function(reportType) {
        const reportModal = document.getElementById('reportModal');
        if (reportModal) {
            reportModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeReportModal = function() {
        const reportModal = document.getElementById('reportModal');
        if (reportModal) {
            reportModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    window.generateReport = function() {
        const studentName = document.getElementById('reportStudentName').value;
        const studentClass = document.getElementById('reportClass').value;
        const attendance = document.getElementById('reportAttendance').value;
        const feeStatus = document.getElementById('reportFeeStatus').value;
        const feeAmount = document.getElementById('reportFeeAmount').value;

        if (!studentName || !studentClass || !attendance || !feeAmount) {
            alert('Please fill in all fields!');
            return;
        }

        const reportView = document.getElementById('reportView');
        reportView.innerHTML = `
            <div style="color: white; line-height: 1.8;">
                <h4 style="color: #ffd700; margin-bottom: 15px; border-bottom: 2px solid rgba(255, 215, 0, 0.3); padding-bottom: 10px;">Report Details</h4>
                <p><strong style="color: #ff8c00;">Student Name:</strong> ${studentName}</p>
                <p><strong style="color: #ff8c00;">Class:</strong> ${studentClass}</p>
                <p><strong style="color: #ff8c00;">Attendance:</strong> ${attendance}%</p>
                <p><strong style="color: #ff8c00;">Fee Status:</strong> ${feeStatus}</p>
                <p><strong style="color: #ff8c00;">Fee Amount:</strong> Rs. ${parseFloat(feeAmount).toLocaleString('en-PK')}</p>
                <hr style="border: 1px solid rgba(255, 215, 0, 0.2); margin: 15px 0;">
                <p style="margin-top: 10px; color: #90EE90;"><strong>✓ Report Generated Successfully</strong></p>
                <p style="font-size: 0.9rem; color: rgba(255, 255, 255, 0.7); margin-top: 10px;">Generated on: ${new Date().toLocaleString('en-PK')}</p>
            </div>
        `;
    };

    // Close modal when clicking outside of it
    const reportModal = document.getElementById('reportModal');
    if (reportModal) {
        reportModal.addEventListener('click', (e) => {
            if (e.target === reportModal) {
                window.closeReportModal();
            }
        });
    }
});
