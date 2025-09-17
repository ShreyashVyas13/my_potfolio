document.addEventListener('DOMContentLoaded', function() {

    // --- Cursor Following Gradient Effect ---
    const gradient = document.querySelector('.cursor-gradient');
    document.addEventListener('mousemove', (e) => {
        gradient.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });

    // --- Scroll-Triggered Animations using Intersection Observer ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    const revealableElements = document.querySelectorAll('.revealable');
    revealableElements.forEach(el => observer.observe(el));

    // --- 3D Tilt Effect for Project Cards ---
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (y / rect.height) * -10; // Max rotation 5deg
            const rotateY = (x / rect.width) * 10;   // Max rotation 5deg

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // --- Typewriter Effect (from previous version) ---
    const typewriterElement = document.getElementById('typewriter');
    const roles = ["Web Developer", "Game Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIndex];
        let text = isDeleting ? currentRole.substring(0, charIndex - 1) : currentRole.substring(0, charIndex + 1);

        typewriterElement.textContent = text;
        charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

        let typeSpeed = isDeleting ? 75 : 150;

        if (!isDeleting && charIndex === currentRole.length + 1) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
});