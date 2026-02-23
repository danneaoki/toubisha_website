const heroPulse = document.querySelector('.hero__pulse');
const words = ['画廊', '額装', '表装', '作品保存'];
let index = 0;

function rotateWord() {
  index = (index + 1) % words.length;
  heroPulse.textContent = words[index];
}

setInterval(rotateWord, 2200);
