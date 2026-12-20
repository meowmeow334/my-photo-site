const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
const dots = Array.from(document.querySelectorAll('.slider-dots .dot'));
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

function showSlide(index) {
  slideIndex = index;
  updateSlider();
}

function updateSlider() {
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === slideIndex);
  });
}

const fullscreenContainer = document.getElementById('fullscreen-container');
const fullscreenImage = document.getElementById('fullscreen-image');

function openFullscreenImage(element) {
  fullscreenImage.src = element.src;
  fullscreenContainer.classList.remove('hidden');
}

function closeFullscreenImage() {
  fullscreenContainer.classList.add('hidden');
}

fullscreenContainer.addEventListener('click', closeFullscreenImage);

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

const captchaCanvas = document.getElementById('captchaCanvas');
const captchaInput = document.getElementById('captchaInput');
const captchaError = document.getElementById('captchaError');
const contactForm = document.querySelector('.contact-form');
let captchaValue = '';

function generateCaptcha() {
  const ctx = captchaCanvas.getContext('2d');
  const chars = '0123456789';
  captchaValue = '';

  for (let i = 0; i < 4; i++) {
    captchaValue += chars[Math.floor(Math.random() * chars.length)];
  }

  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(0, 0, captchaCanvas.width, captchaCanvas.height);

  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 200}, ${Math.random() * 200}, ${Math.random() * 200}, 0.5)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * captchaCanvas.width, Math.random() * captchaCanvas.height);
    ctx.lineTo(Math.random() * captchaCanvas.width, Math.random() * captchaCanvas.height);
    ctx.stroke();
  }

  ctx.font = 'bold 26px Arial';
  ctx.fillStyle = '#333';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < captchaValue.length; i++) {
    ctx.save();
    const x = 20 + i * 28;
    const y = captchaCanvas.height / 2 + (Math.random() * 6 - 3);
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.3);
    ctx.fillText(captchaValue[i], 0, 0);
    ctx.restore();
  }
}

generateCaptcha();
captchaCanvas.addEventListener('click', generateCaptcha);

contactForm.addEventListener('submit', function (e) {
  if (captchaInput.value.trim() !== captchaValue) {
    e.preventDefault();
    captchaError.textContent = 'Неверный код с картинки';
    captchaInput.value = '';
    generateCaptcha();
  } else {
    captchaError.textContent = '';
  }
});
