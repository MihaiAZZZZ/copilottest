// Mobile navigation toggle
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if(toggle && navList){
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('open');
    });

    // Close when clicking a link (mobile)
    navList.addEventListener('click', (e) => {
      if(e.target.matches('a')){
        navList.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape'){
        navList.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
      if(!navList.contains(e.target) && !toggle.contains(e.target)){
        navList.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();

// Simple contact form validation + simulate submission
(function(){
  const form = document.getElementById('contact-form');
  if(!form) return;

  const statusEl = document.getElementById('form-status');

  function showError(name, message){
    const el = form.querySelector(`.error[data-for="${name}"]`);
    if(el) el.textContent = message || '';
  }
  function clearErrors(){
    form.querySelectorAll('.error').forEach(e => e.textContent = '');
  }

  function isEmail(val){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    statusEl.textContent = '';

    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    let ok = true;
    if(!name){ showError('name','Please enter your name'); ok = false; }
    if(!email){ showError('email','Please enter an email'); ok = false; }
    else if(!isEmail(email)){ showError('email','Please enter a valid email'); ok = false; }
    if(!message){ showError('message','Please enter a message'); ok = false; }

    if(!ok) return;

    statusEl.textContent = 'Sending...';
    // simulate network request
    setTimeout(() => {
      // In a real site, here you would POST to your backend or service.
      statusEl.textContent = "Thanks — we'll be in touch shortly.";
      form.reset();
    }, 900);
  });
})();

// Page-load animation orchestration
(function(){
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyStagger(){
    document.querySelectorAll('.stagger').forEach(container => {
      Array.from(container.children).forEach((child, i) => {
        child.style.transitionDelay = `${i * 80}ms`;
      });
    });
  }

  function animateNavItems(){
    document.querySelectorAll('.nav-list').forEach(nav => {
      Array.from(nav.querySelectorAll('a')).forEach((a, i) => {
        a.style.transitionDelay = `${i * 40}ms`;
      });
    });
  }

  function animateCards(){
    document.querySelectorAll('.card-stacked .card').forEach((card, i) => {
      // give each card a slight entrance delay
      card.style.transitionDelay = `${i * 120}ms`;
      // the class triggers the final transform defined in CSS
      card.classList.add('animate-in');
    });
  }

  function onLoad(){
    // If user prefers reduced motion, simply mark as loaded without transitions
    if(prefersReduced){
      document.documentElement.classList.add('is-loaded');
      return;
    }

    // set inline delays for staggered effects then mark loaded
    applyStagger();
    animateNavItems();
    animateCards();

    // small timeout to ensure transitions pick up the inline delays
    window.requestAnimationFrame(() => {
      document.documentElement.classList.add('is-loaded');
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', onLoad);
  } else {
    onLoad();
  }
})();