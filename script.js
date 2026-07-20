// Small interactive behaviors: theme toggle, quotes, gallery modal
(function(){
  // Theme toggle (light/dark simplified)
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.style.getPropertyValue('--bg') === '#0b0b0c';
    if (isDark) {
      // light-ish tweak
      root.style.setProperty('--bg','#f5f5f5');
      root.style.setProperty('--card','#ffffff');
      root.style.setProperty('--text','#111');
      root.style.setProperty('--muted','#444');
      root.style.setProperty('--glass','rgba(0,0,0,0.03)');
      themeToggle.setAttribute('aria-pressed','true');
    } else {
      root.style.setProperty('--bg','#0b0b0c');
      root.style.setProperty('--card','#0f1112');
      root.style.setProperty('--text','#e6e6e6');
      root.style.setProperty('--muted','#9aa0a6');
      root.style.setProperty('--glass','rgba(255,255,255,0.03)');
      themeToggle.setAttribute('aria-pressed','false');
    }
  });

  // Quotes
  const quotes = {
    1: "Tonight's the night.",
    2: "I am what I am.",
    3: "If I believe in anything, it's that people are okay."
  };
  const quoteText = document.getElementById('quoteText');
  document.querySelectorAll('.quote-controls button').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const id = btn.getAttribute('data-quote');
      quoteText.textContent = quotes[id] || quotes[1];
    });
  });

  // Gallery modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.gallery-grid img').forEach(img=>{
    img.addEventListener('click', ()=> {
      const full = img.dataset.full || img.src;
      modalImg.src = full;
      modalImg.alt = img.alt || '';
      modalCaption.textContent = img.alt || '';
      modal.setAttribute('aria-hidden','false');
      // trap focus briefly
      modalClose.focus();
    });
  });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=> {
    if (e.target === modal) closeModal();
  });
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalImg.src = '';
  }

  // Smooth in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });
})();