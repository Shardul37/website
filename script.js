document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('razercode-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }

    // Toggle theme
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('razercode-theme', newTheme);
        
        // Add a small rotation animation to the button
        themeToggleBtn.style.transform = 'rotate(180deg) scale(0.9)';
        setTimeout(() => {
            themeToggleBtn.style.transform = 'none';
        }, 300);
    });

    // 3D effect for the glass container based on mouse movement
    const container = document.querySelector('.glass-container');
    
    document.addEventListener('mousemove', (e) => {
        if(window.innerWidth > 992) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            container.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateY(0)`;
        }
    });

    // Reset transform when mouse leaves
    document.addEventListener('mouseleave', () => {
        if(window.innerWidth > 992) {
            container.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)';
        }
    });
});
