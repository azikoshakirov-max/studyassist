// This file can handle analytics or more complex UI interactions if needed
// For now, the landing page is highly optimized for static load.

document.addEventListener('DOMContentLoaded', () => {
    console.log('StudyAssist Mobile Landing initialized.');
    
    // Add touch vibration for feedback on modern Android devices if supported
    const buttons = document.querySelectorAll('.cta-button');
    buttons.forEach(btn => {
        btn.addEventListener('touchstart', () => {
            if (window.navigator.vibrate) {
                window.navigator.vibrate(5);
            }
        });
    });

    // Handle smooth internal navigation if we add any anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});