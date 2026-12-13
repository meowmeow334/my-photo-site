const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

function updateSlider() {
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
}

function openFullscreenImage(imgElement) {
  const container = document.getElementById('fullscreen-container');
  const fullscreenImg = document.getElementById('fullscreen-image');
  fullscreenImg.src = imgElement.src;
  container.classList.remove('hidden');
}

function closeFullscreenImage() {
  const container = document.getElementById('fullscreen-container');
  container.classList.add('hidden');
}

document.getElementById('fullscreen-container').addEventListener('click', function(e) {
  if (e.target === this) {
    closeFullscreenImage();
  }
});

const scrollToTopButton = document.getElementById('scrollToTopButton');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollToTopButton.style.display = 'block';
  } else {
    scrollToTopButton.style.display = 'none';
  }
});

scrollToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});