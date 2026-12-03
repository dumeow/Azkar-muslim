// 1) التبديل بين التبويبات
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// 2) رسالة تظهر ثم تختفي
const toast = document.getElementById('toast');
let timer;
function showMessage(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// 3) عدّاد كل ذكر
document.querySelectorAll('.dhikr').forEach(card => {
  const btn = card.querySelector('.counter');
  const total = Number(card.dataset.count);
  let left = total;
  btn.textContent = left;
  btn.addEventListener('click', () => {
    if (left === 0) return;
    left--;
    btn.textContent = left;
    btn.style.setProperty('--p', ((total - left) / total) * 100);
    if (left === 0) {
      card.classList.add('done');
      btn.textContent = '✓';
      showMessage('تقبّل الله منك 🤍');
    }
  });
});

// 4) زر رسالة اليوم
const messages = [
  'ابدأ يومك بذكر الله',
  'جعل الله أيامك مباركة',
  'اجعل لك وردًا يوميًا ولو كان قصيرًا',
  'اللهم اجعلنا من الذاكرين'
];
document.getElementById('msgBtn').addEventListener('click', () => {
  showMessage(messages[Math.floor(Math.random() * messages.length)]);
});
