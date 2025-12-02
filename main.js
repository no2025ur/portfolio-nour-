
document.addEventListener('DOMContentLoaded', function () {
  if (typeof Typed !== 'undefined') {
    new Typed('.typed-text', {
      strings: ['an engineering student', 'a web developer'],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1200,
      loop: true
    });
  }

  
  const progressEls = document.querySelectorAll('.progress');
  progressEls.forEach(el => {
    const percent = parseInt(el.getAttribute('data-percent') || '0', 10);
    const inner = el.querySelector('span');
   
    setTimeout(() => {
      inner.style.width = Math.min(Math.max(percent,0),100) + '%';
    }, 200);
    
    el.setAttribute('data-percent', percent);
  });

  
  const radials = document.querySelectorAll('.radial');
  radials.forEach(rad => {
    const percent = parseInt(rad.getAttribute('data-percent') || '0', 10);
    const circle = rad.querySelector('.fg');
  
    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (circumference * Math.min(Math.max(percent,0),100) / 100);
    
    setTimeout(() => {
      circle.style.strokeDashoffset = offset;
    }, 300);
    
    const valueEl = rad.querySelector('.radial-value');
    if (valueEl) valueEl.textContent = percent + '%';
  });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      alert('Merci — message reçu (exemple).');
      form.reset();
    });
  }
});
