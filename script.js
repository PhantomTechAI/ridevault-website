// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add active class to nav on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Update store button links when they become available
// You can update these with actual App Store and Play Store URLs
function updateStoreLinks() {
    const appStoreLink = ''; // Add your App Store URL here
    const playStoreLink = ''; // Add your Play Store URL here

    if (appStoreLink) {
        document.querySelector('.app-store').href = appStoreLink;
    }
    if (playStoreLink) {
        document.querySelector('.play-store').href = playStoreLink;
    }
}

// Call on page load
updateStoreLinks();