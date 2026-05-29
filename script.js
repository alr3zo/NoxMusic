const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  slides[index].classList.add('active');
}

function nextSlide() {

  currentSlide++;

  if(currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);
}

setInterval(nextSlide, 5000);

// THEME TOGGLE
const themeBtn = document.getElementById('themeToggle');

themeBtn.addEventListener('click', () => {

  document.body.classList.toggle('light');

  if(document.body.classList.contains('light')) {
    themeBtn.innerHTML = '🌙';
  }
  else {
    themeBtn.innerHTML = '☀';
  }
});

// PLAY BUTTON EFFECT
const playButtons = document.querySelectorAll('.track-card button');

playButtons.forEach(button => {

  button.addEventListener('click', () => {

    button.innerHTML = '❚❚';

    button.style.transform = 'scale(1.2)';

    setTimeout(() => {
      button.innerHTML = '▶';
      button.style.transform = 'scale(1)';
    }, 1800);
  });
});

// FADE IN ON SCROLL
const cards = document.querySelectorAll('.track-card');

window.addEventListener('scroll', () => {

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0px)';
    }
  });
});

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = '0.7s';
});