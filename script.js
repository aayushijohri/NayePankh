// Sticky Navbar Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = revealElements[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            revealElements[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Initial check

// Animated Counters
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target + '+';
            }
        };
        updateCount();
    });
};

// Intersection Observer for Counters
const statsSection = document.querySelector('.stats');
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

if (statsSection) statsObserver.observe(statsSection);

// Volunteer Form Handling
const volunteerForm = document.getElementById('volunteerForm');
const formSuccess = document.getElementById('formSuccess');

if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add ripple effect or button state change
        const btn = volunteerForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Processing...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            volunteerForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Re-show form after 5 seconds for demo purposes
            /*
            setTimeout(() => {
                volunteerForm.reset();
                volunteerForm.style.display = 'block';
                formSuccess.style.display = 'none';
                btn.innerText = originalText;
                btn.disabled = false;
            }, 5000);
            */
        }, 1500);
    });
}

// Smooth Scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Simple Testimonial Slider logic (if more cards were added)
/*
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-card');
const wrapper = document.querySelector('.testimonial-wrapper');

function moveSlider() {
    currentSlide++;
    if (currentSlide >= slides.length) currentSlide = 0;
    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// setInterval(moveSlider, 5000);
*/

// Button Ripple Effect
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;
        
        let ripples = document.createElement('span');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';
        ripples.classList.add('ripple'); // CSS for ripple would need to be added to style.css if desired
        // this.appendChild(ripples);
        
        // setTimeout(() => ripples.remove(), 1000);
    });
});
