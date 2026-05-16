// Initialize Lucide Icons
lucide.createIcons();

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    
    // Update Icon
    if (isLight) {
        icon.setAttribute('data-lucide', 'sun');
    } else {
        icon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
});

// PDF Generation (Using window.print for high-fidelity)
const downloadBtn = document.getElementById('download-pdf');

downloadBtn.addEventListener('click', () => {
    // Hide controls during print
    const controls = document.querySelector('.controls');
    controls.style.display = 'none';
    
    // Trigger Print
    window.print();
    
    // Show controls back
    controls.style.display = 'flex';
});

// Add smooth scroll reveal for timeline items
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease-out';
    observer.observe(item);
});

// Observation logic update
const style = document.createElement('style');
style.textContent = `
    .timeline-item.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);
