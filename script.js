// script.js — версия Premium Grid
// Общие утилиты: smooth scroll, filters, gallery, modal, booking

/* Smooth scroll for internal links */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
});

/* Modal: call */
function openCallModal(){
  const m = document.getElementById('callModal');
  if(!m) return;
  m.style.display = 'flex';
}
function closeCallModal(){
  const m = document.getElementById('callModal');
  if(!m) return;
  m.style.display = 'none';
}
function submitCallRequest(){
  const name = document.getElementById('call_name')?.value || '';
  const phone = document.getElementById('call_phone')?.value || '';
  if(!phone.trim()){ alert('Укажите телефон'); return; }
  alert('Заявка принята. Мы перезвоним на ' + phone);
  closeCallModal();
}

/* Filters (catalog.html) */
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if(filterBtns.length){
    const cards = document.querySelectorAll('.catalog-grid .card');
    filterBtns.forEach(btn => btn.addEventListener('click', () => {
      filterBtns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(c=> {
        if(!f || f === 'all') c.style.display = '';
        else c.style.display = c.classList.contains(f) ? '' : 'none';
      });
    }));
  }

  // Init any galleries on page
  initAllGalleries();
});

/* Gallery helper: supports multiple galleries on page */
function initAllGalleries(){
  const galleries = document.querySelectorAll('.gallery');
  galleries.forEach(gallery => {
    const imgs = Array.from(gallery.querySelectorAll('img'));
    if(!imgs.length) return;
    let idx = imgs.findIndex(i => i.classList.contains('active'));
    if(idx < 0) idx = 0;
    show(idx);

    const prev = gallery.querySelector('.prev');
    const next = gallery.querySelector('.next');

    if(prev) prev.addEventListener('click', () => { idx = (idx - 1 + imgs.length) % imgs.length; show(idx); });
    if(next) next.addEventListener('click', () => { idx = (idx + 1) % imgs.length; show(idx); });

    // keyboard support when gallery focused
    gallery.tabIndex = 0;
    gallery.addEventListener('keydown', (ev) => {
      if(ev.key === 'ArrowLeft') prev && prev.click();
      if(ev.key === 'ArrowRight') next && next.click();
    });

    function show(i){
      imgs.forEach((im,j)=> im.classList.toggle('active', j===i));
    }
  });
}

/* Back function: history.back or go to index#catalog-short */
function goBack(){
  if(window.history.length>1) { window.history.back(); return; }
  window.location.href = 'index.html#catalog-short';
}

/* Booking: generic sendBooking (pages pass machine name) */
function sendBooking(machineName){
  const name = document.querySelector('#name')?.value || document.querySelector('#booking_name')?.value || '';
  const phone = document.querySelector('#phone')?.value || document.querySelector('#booking_phone')?.value || '';
  const date = document.querySelector('#date')?.value || '';
  const time = document.querySelector('#time')?.value || '';
  const machine = machineName || document.querySelector('#machine')?.value || '';

  if(!name || !phone || !date){ alert('Пожалуйста, заполните имя, телефон и дату.'); return; }

  alert('Заявка принята!\nТехника: ' + machine + '\nДата: ' + date + ' ' + (time || '') + '\nТелефон: ' + phone);
}
