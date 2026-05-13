document.getElementById("year").textContent = new Date().getFullYear();

//Slideshow

let slideIndex = 1;
showSlides();

function showSlides() {
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("slide-dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.add("w3-hide");
    dots[i].classList.add("w3-opacity");
    dots[i].classList.remove("dot-active");
  }

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  
  slides [slideIndex - 1].classList.remove("w3-hide");
  dots [slideIndex - 1].classList.remove("w3-opacity");
  dots[slideIndex -1].classList.add("dot-active");

  setTimeout(showSlides, 4000);
}

function currentSlide(n) {
  slideIndex = n - 1;
  showSlides();
}

//mobile 

function toggleNav() {
  let nav = document.getElementById("mobileNav");
  let icon = document.getElementById("menuIcon");
  nav.classList.toggle("w3-hide");
  icon.className = nav.classList.contains("w3-hide")
    ? "fa-solid fa-bars"
    : "fa-solid fa-xmark"; 
}


//-modals

function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display="none"
}


//back to top button
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

//show floating back to top button when scrolled down
window.onscroll = function() {
  let btn = document.getElementById("backToTop");
  btn.style.display = window.scrollY > 300 ? "block" : "none";
};

