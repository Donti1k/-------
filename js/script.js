function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ru-RU');
    const dateString = now.toLocaleDateString('ru-RU', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    document.getElementById('clock').textContent = timeString;
    document.getElementById('date').textContent = dateString;
}
updateClock();
setInterval(updateClock, 1000);
const themeSwitcher = document.getElementById('themeSwitcher');

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeSwitcher.textContent = savedTheme === 'dark' ? 'Светлее' : 'Темнее';
}

themeSwitcher.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    themeSwitcher.textContent = newTheme === 'dark' ? 'Светлее' : 'Темнее';
});
const statuses = [
    { text: '200 OK', color: '#28a745', indicatorClass: 'status-ok' },
    { text: '500 Error', color: '#dc3545', indicatorClass: 'status-error' },
    { text: '404 Not Found', color: '#fd7e14', indicatorClass: 'status-not-found' }
];

const checkStatusBtn = document.getElementById('checkStatusBtn');
const statusText = document.getElementById('statusText');
const statusIndicator = document.getElementById('statusIndicator');
const loader = document.getElementById('loader');

checkStatusBtn.addEventListener('click', () => {
    checkStatusBtn.disabled = true;
    loader.style.display = 'inline-block';
    statusText.textContent = 'Проверка...';
    statusIndicator.style.backgroundColor = '#ccc';
    setTimeout(() => {
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        statusText.textContent = randomStatus.text;
        statusIndicator.style.backgroundColor = randomStatus.color;
        statusIndicator.className = 'status-indicator ' + randomStatus.indicatorClass;
        checkStatusBtn.disabled = false;
        loader.style.display = 'none';
    }, 1500);
});
const userForm = document.getElementById('userForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');

userForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let hasErrors = false;
    if (username.value.trim().length < 3) {
        usernameError.textContent = 'Имя должно быть длиннее 3 символов';
        usernameError.style.display = 'block';
        hasErrors = true;
    } else {
        usernameError.style.display = 'none';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        emailError.textContent = 'Введите корректный Email';
        emailError.style.display = 'block';
        hasErrors = true;
    } else {
        emailError.style.display = 'none';
    }
    if (!hasErrors) {
        alert('Форма отправлена!\nИмя: ' + username.value + '\nEmail: ' + email.value);
        userForm.reset();
    }
});