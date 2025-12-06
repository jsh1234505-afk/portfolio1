// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scroll for "더 알아보기" button
const heroButton = document.querySelector('.hero .btn-primary');
if (heroButton) {
    heroButton.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSection = document.querySelector('#about');
        
        if (targetSection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
    
    lastScroll = currentScroll;
});


// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add active class to nav link based on scroll position
const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', updateActiveNavLink);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    updateActiveNavLink();
    
    // Remove initial opacity/transform from first section (hero)
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
});

// Mini Game - Number Guessing Game
let targetNumber = 0;
let attempts = 0;
let minRange = 1;
let maxRange = 100;
let gameActive = false;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const resetBtn = document.getElementById('reset-btn');
const hintText = document.getElementById('hint-text');
const attemptsDisplay = document.getElementById('attempts');
const gameResult = document.getElementById('game-result');

// Initialize game
function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    minRange = 1;
    maxRange = 100;
    gameActive = true;
    attemptsDisplay.textContent = attempts;
    hintText.textContent = '1부터 100 사이의 숫자를 입력하세요!';
    gameResult.textContent = '';
    gameResult.className = 'game-result';
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    console.log('Target number:', targetNumber); // For debugging (remove in production)
}

// Check guess
function checkGuess() {
    if (!gameActive) return;
    
    const guess = parseInt(guessInput.value);
    
    // Validate input
    if (isNaN(guess) || guess < 1 || guess > 100) {
        gameResult.textContent = '1부터 100 사이의 숫자를 입력해주세요!';
        gameResult.className = 'game-result error';
        return;
    }
    
    attempts++;
    attemptsDisplay.textContent = attempts;
    
    if (guess === targetNumber) {
        // Correct guess
        gameResult.textContent = `🎉 정답입니다! ${attempts}번 만에 맞췄어요!`;
        gameResult.className = 'game-result success';
        gameActive = false;
        guessInput.disabled = true;
        guessBtn.disabled = true;
    } else if (guess < targetNumber) {
        // Too low
        minRange = guess + 1;
        gameResult.textContent = `📈 더 큰 숫자입니다! (${minRange} ~ ${maxRange})`;
        gameResult.className = 'game-result info';
        hintText.textContent = `${minRange}부터 ${maxRange} 사이의 숫자입니다`;
    } else {
        // Too high
        maxRange = guess - 1;
        gameResult.textContent = `📉 더 작은 숫자입니다! (${minRange} ~ ${maxRange})`;
        gameResult.className = 'game-result info';
        hintText.textContent = `${minRange}부터 ${maxRange} 사이의 숫자입니다`;
    }
    
    guessInput.value = '';
    guessInput.focus();
}

// Event listeners
if (guessBtn) {
    guessBtn.addEventListener('click', checkGuess);
}

if (resetBtn) {
    resetBtn.addEventListener('click', initGame);
}

if (guessInput) {
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkGuess();
        }
    });
}

// Initialize game on page load
if (guessInput && guessBtn && resetBtn) {
    initGame();
}

