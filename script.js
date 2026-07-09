const progressBar = document.querySelector('#bar');
const progressBarValue = document.querySelector('#value');
const animateToggle = document.querySelector('#animate');
const hideToggle = document.querySelector('#hide');

progressBarValue.addEventListener( 'input', (e) => {
  console.log(e.target.value);
  const curValue = e.target.value;
  progressBar.style.background = 
  `conic-gradient(
    blue 0% ${curValue}%, 
    lightgray ${curValue}% 100%
  )`;
});

animateToggle.addEventListener('change', (e) => {
  if (e.target.checked) {
    progressBar.style.animation = 'animation 2s linear infinite';
  } else {
    progressBar.style.animation = 'none'
  }
});

hideToggle.addEventListener('change', (e) => {
  if (e.target.checked) {
    progressBar.style.visibility = 'hidden';
  } else {
    progressBar.style.visibility = 'visible'
  }
});