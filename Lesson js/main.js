// Initialize Lucide Icons
lucide.createIcons();

const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const formWrapper = document.getElementById('formWrapper');
const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');

// Open Form
openBtn.addEventListener('click', () => {
    formWrapper.classList.replace('hidden', 'show');
    openBtn.style.display = 'none'; // Hide the main button when form is open
});

// Close Form (The X button)
closeBtn.addEventListener('click', () => {
    formWrapper.classList.replace('show', 'hidden');
    openBtn.style.display = 'block'; // Show the main button again
});

// Toggle Password Visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    const icon = togglePassword.querySelector('i');
    icon.setAttribute('data-lucide', type === 'text' ? 'eye-off' : 'eye');
    
    lucide.createIcons();
});