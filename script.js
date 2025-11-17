document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('passwordInput');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const eyeOffIcon = document.getElementById('eyeOffIcon');
    const strengthDisplay = document.getElementById('strengthDisplay');
    const strengthLevel = document.getElementById('strengthLevel');
    const progressFill = document.getElementById('progressFill');
    const percentageValue = document.getElementById('percentageValue');
    const criteriaList = document.getElementById('criteriaList');
    const generateBtn = document.getElementById('generateBtn');
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');

    // --- Password Strength Logic ---

    const criteria = [
        { regex: /.{8,}/, text: "Minimum 8 characters" },
        { regex: /[A-Z]/, text: "At least one uppercase letter (A-Z)" },
        { regex: /[a-z]/, text: "At least one lowercase letter (a-z)" },
        { regex: /[0-9]/, text: "At least one number (0-9)" },
        { regex: /[^A-Za-z0-9]/, text: "At least one special character" },
    ];

    const strengthLabels = ["Bad", "Good", "Very Good", "Excellent", "Fabulous"];
    const strengthColors = [
        "var(--strength-bad)", 
        "var(--strength-good)", 
        "var(--strength-very-good)", 
        "var(--strength-excellent)", 
        "var(--strength-fabulous)"
    ];

    function checkPasswordStrength(password) {
        let score = 0;
        let metCriteriaCount = 0;
        const metCriteria = [];

        if (password.length > 0) {
            score += Math.min(password.length / 16, 1) * 20; // Max 20 points for length

            criteria.forEach(item => {
                const isMet = item.regex.test(password);
                if (isMet) {
                    score += 20;
                    metCriteriaCount++;
                }
                metCriteria.push({ ...item, isMet });
            });

            // Adjust score based on criteria count (Max 100 points)
            score = Math.min(score, 100);
        }

        const percentage = Math.round(score);

        // Determine strength index
        let strengthIndex = 0;
        if (percentage >= 80) {
            strengthIndex = 4; // Fabulous
        } else if (percentage >= 60) {
            strengthIndex = 3; // Excellent
        } else if (percentage >= 40) {
            strengthIndex = 2; // Very Good
        } else if (percentage >= 20) {
            strengthIndex = 1; // Good
        } else {
            strengthIndex = 0; // Bad
        }

        return { percentage, metCriteria, strengthIndex };
    }

    function updateStrengthDisplay(password) {
        if (password.length === 0) {
            strengthDisplay.classList.add('hidden');
            criteriaList.innerHTML = '';
            return;
        }

        strengthDisplay.classList.remove('hidden');

        const { percentage, metCriteria, strengthIndex } = checkPasswordStrength(password);

        percentageValue.textContent = `${percentage}%`;
        strengthLevel.textContent = strengthLabels[strengthIndex];
        strengthLevel.style.color = strengthColors[strengthIndex];
        progressFill.style.width = `${percentage}%`;
        progressFill.style.backgroundColor = strengthColors[strengthIndex];

        criteriaList.innerHTML = metCriteria.map(item => `
            <div class="criterion ${item.isMet ? 'met' : 'not-met'}">
                <div class="criterion-icon">
                    ${item.isMet ? '✓' : '✖'}
                </div>
                <span class="criterion-text">${item.text}</span>
            </div>
        `).join('');
    }

    passwordInput.addEventListener('input', (event) => {
        updateStrengthDisplay(event.target.value);
    });

    // Initial check on load (in case of browser autofill)
    updateStrengthDisplay(passwordInput.value);

    // --- Password Toggle Logic ---

    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle icons
        eyeIcon.classList.toggle('hidden', type === 'text');
        eyeOffIcon.classList.toggle('hidden', type === 'password');
    });

    // --- Password Generator Logic ---

    function generateSecurePassword(length = 16) {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const special = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
        
        const allChars = uppercase + lowercase + numbers + special;
        let password = '';

        // Ensure at least one of each required character type
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += special[Math.floor(Math.random() * special.length)];

        // Fill the rest of the password length randomly
        for (let i = password.length; i < length; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }

        // Shuffle the password characters to ensure randomness in placement
        return password.split('').sort(() => 0.5 - Math.random()).join('');
    }

    generateBtn.addEventListener('click', () => {
        const newPassword = generateSecurePassword();
        passwordInput.value = newPassword;
        updateStrengthDisplay(newPassword);
        
        // Ensure input is visible after generation
        passwordInput.setAttribute('type', 'text');
        eyeIcon.classList.add('hidden');
        eyeOffIcon.classList.remove('hidden');
    });

    // --- Theme Toggle Logic ---

    function setTheme(isDarkMode) {
        document.body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem('darkMode', isDarkMode);
        
        sunIcon.classList.toggle('hidden', isDarkMode);
        moonIcon.classList.toggle('hidden', !isDarkMode);
    }

    themeToggle.addEventListener('click', () => {
        const isDarkMode = document.body.classList.contains('dark-mode');
        setTheme(!isDarkMode);
    });

    // Apply saved theme on load
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        setTheme(true);
    } else {
        // Set default to light mode if not set or set to false
        setTheme(false);
    }
});

// Global function to allow inline HTML onclick to work
window.scrollToChecker = function() {
    document.getElementById('checker').scrollIntoView({ behavior: 'smooth' });
};