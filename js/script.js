let slideIndex = 1;
let isAccessible = false;

showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}

function changeAccessible() {
  // Change accessibility. If off becomes on, if on becomes off
  isAccessible = !isAccessible;

  // Get the line to change
  var link = document.getElementById("accessibleStyleLink");

  // Add accessible stylesheet if now accessible
  if (isAccessible) {
    link.setAttribute("href", "css/accessibleStyle.css")
  }

  // Remove accesible style sheet if now not accessible
  else {
    link.setAttribute("href", "")
  }

}

