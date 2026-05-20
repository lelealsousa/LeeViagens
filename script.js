const slides = document.querySelectorAll('.slides img');

let current = 0;

function showSlide(index){

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  slides[index].classList.add('active');
}

document.querySelector('.next').addEventListener('click', () => {

  current++;

  if(current >= slides.length){
    current = 0;
  }

  showSlide(current);

});

document.querySelector('.prev').addEventListener('click', () => {

  current--;

  if(current < 0){
    current = slides.length - 1;
  }

  showSlide(current);

});

setInterval(() => {

  current++;

  if(current >= slides.length){
    current = 0;
  }

  showSlide(current);

}, 4000);