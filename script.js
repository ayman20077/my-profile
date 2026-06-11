// Small JS for interactions: theme toggle and contact form handling
(function(){
  const root = document.documentElement;
  const body = document.body;
  const yearEl = document.getElementById('year');
  const themeToggle = document.getElementById('themeToggle');
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  // set year
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // theme (persist in localStorage)
  const saved = localStorage.getItem('theme');
  if(saved === 'light') body.classList.add('light');

  themeToggle && themeToggle.addEventListener('click', ()=>{
    body.classList.toggle('light');
    localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  });

  // basic form handling (no network)
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const msg = data.get('message');
    if(!name || !email || !msg){
      status.textContent = 'Please fill out all fields.';
      return;
    }
    // simulate send
    status.textContent = 'Sending...';
    setTimeout(()=>{
      status.textContent = 'Thanks — your message was received (demo).';
      form.reset();
    }, 800);
  });
})();