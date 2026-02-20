// JavaScript to handle "Learn More" buttons

document.querySelectorAll('.learn-more').forEach(button => {
    button.addEventListener('click', () => {
        const bio = button.nextElementSibling;
        const isVisible = bio.style.display === 'block';
        
        // Hide all bios
        document.querySelectorAll('.bio').forEach(bio => bio.style.display = 'none');

        // Toggle the clicked bio
        bio.style.display = isVisible ? 'none' : 'block';
    });
});
