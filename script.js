let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("myslides");
    
    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    // Move to the next slide
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }    
    
    // Display the current slide
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].style.display = "block";  
    }
    
    // Change image every 3 seconds
    setTimeout(showSlides, 3000); 
}