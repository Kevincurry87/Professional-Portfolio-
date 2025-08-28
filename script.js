document.addEventListener('DOMContentLoaded', () => {
    // Basic active navigation link highlighting
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else if (currentPath === '' && link.getAttribute('href') === 'index.html') {
            // Highlight Home if on the root URL
            link.classList.add('active');
        }
    });

    // You can add more interactive JavaScript here
    // For example, a responsive navigation toggle for mobile
    // const navToggle = document.querySelector('.nav-toggle');
    // const navMenu = document.querySelector('.nav-links');
    // if (navToggle) {
    //     navToggle.addEventListener('click', () => {
    //         navMenu.classList.toggle('active');
    //     });
    // }
});

