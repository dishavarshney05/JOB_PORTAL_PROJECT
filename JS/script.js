var slideIndex = 0;
var slides = document.querySelectorAll('.banner img');
var banner = document.querySelector('.banner');
var time = 5000; // Time between slides (5 seconds)
var dots = document.querySelectorAll('.dot');

// Clone the first and last slides
var firstClone = slides[0].cloneNode(true);
var lastClone = slides[slides.length - 1].cloneNode(true);

// Add the clones to the banner container
banner.appendChild(firstClone);
banner.insertBefore(lastClone, slides[0]);

// Update the slides NodeList to include the clones
slides = document.querySelectorAll('.banner img');

// Set the banner to start showing the first actual slide
banner.style.transform = 'translateX(' + (-100) + '%)'; // the slide is 100% wide, so -100% will show the first slide

// Update the slide index
slideIndex = 1;

function updateSlidePosition() {
    banner.style.transition = 'transform 0.5s ease-in-out';
    banner.style.transform = 'translateX(' + (-slideIndex * 100) + '%)';
    //this is the code that makes the slide move such as our slide number is 1 and we multiply it by 100% so it will move to the right side of the screen
}

function prevSlide() {
    if (slideIndex <= 1) {
        slideIndex = slides.length - 2;
        banner.style.transition = 'none'; // Disable transition for instant jump
        banner.style.transform = 'translateX(' + (-slideIndex * 100) + '%)';
        setTimeout(() => {
            banner.style.transition = 'transform 0.5s ease-in-out'; // Re-enable transition
            slideIndex--;
            changeSlide();
        }, 0);
    } else {
        slideIndex--;
        changeSlide();
    }
}

function nextSlide() {
    if (slideIndex >= slides.length - 2) {
        slideIndex++;
        changeSlide();
        setTimeout(() => {
            banner.style.transition = 'none'; // Disable transition for instant jump
            slideIndex = 1;
            banner.style.transform = 'translateX(' + (-slideIndex * 100) + '%)';
            setTimeout(() => {
                banner.style.transition = 'transform 0.5s ease-in-out'; // Re-enable transition
            }, 0);
        }, 500); // 500ms matches the CSS transition duration
    } else {
        slideIndex++;
        changeSlide();
    }
}

function currentSlide(index) {
    slideIndex = index;
    changeSlide();
}

function changeSlide() {
    updateSlidePosition();

    // Remove all active classes from dots
    dots.forEach(function(dot) {
        dot.classList.remove('active');
    });

    // Add active class to the correct dot
    // Handle the case when the cloned slide is displayed
    if (slideIndex == slides.length - 1) {
        dots[0].classList.add('active');
    } else if (slideIndex == 0) {
        dots[dots.length - 1].classList.add('active');
    } else {
        dots[slideIndex - 1].classList.add('active');
    }
}

// Auto slide with infinite loop
function startInfiniteSlide() {
    setInterval(function() {
        nextSlide();
    }, time);
}

// Initialize the first slide
changeSlide();

// Start the infinite sliding animation
startInfiniteSlide();

// make images responsive
slides.forEach(function(slide) {
    slide.style.width = '100%';
});

// make the images clickable
slides.forEach(function(slide) {
    slide.addEventListener('click', function() {
        window.location.href = 'register.html';
        if (slideIndex == 1) {
            window.location.href = 'register.html';
        } else if (slideIndex == 2) {
            window.location.href = 'register.html';
        } else if (slideIndex == 3) {
            window.location.href = 'register.html';
        }

        // if already registered and logged in
        window.location.href = 'dashboard.html';
        

    });
});

var copy = document.querySelector('.scroll-items').cloneNode(true);
document.querySelector('.scroll-items').parentNode.appendChild(copy);