// Порция из вашей программы, адаптированная под веб
const w = "zxcvbnm,./asdfghjkl;qwertyuiop";
const a = "1234567890";
const d = "&^%$#@!*?";
const rf = w + a + d;

// Функция генерации случайной строки длиной 25
function generateRandomString(length = 25) {
  const pool = rf;
  let res = "";
  for (let i = 0; i < length; i++) {
    res += pool[Math.floor(Math.random() * pool.length)];
  }
  return res;
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('generateBtn');
  const resultEl = document.getElementById('result');

  btn.addEventListener('click', () => {
    const str = generateRandomString(25);
    resultEl.textContent = str;
  });

  // По умолчанию можно показать одно значение
  resultEl.textContent = generateRandomString(25);
});