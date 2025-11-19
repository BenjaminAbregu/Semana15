const btnMenu = document.getElementById('btn-menu');
    const mobileNav = document.getElementById('mobileNav');
    btnMenu && btnMenu.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });

    document.getElementById('anio').textContent = new Date().getFullYear();
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (!mobileNav.classList.contains('hidden')) mobileNav.classList.add('hidden');
        }
      });
    });
    const form = document.getElementById('contactForm');
    form && form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      if (!name.value.trim()) {
        valid = false;
        name.classList.add('border-red-500');
        document.getElementById('err-name').classList.remove('hidden');
      } else {
        name.classList.remove('border-red-500');
        document.getElementById('err-name').classList.add('hidden');
      }
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRx.test(email.value)) {
        valid = false;
        email.classList.add('border-red-500');
        document.getElementById('err-email').classList.remove('hidden');
      } else {
        email.classList.remove('border-red-500');
        document.getElementById('err-email').classList.add('hidden');
      }
      if (!message.value.trim()) {
        valid = false;
        message.classList.add('border-red-500');
        document.getElementById('err-message').classList.remove('hidden');
      } else {
        message.classList.remove('border-red-500');
        document.getElementById('err-message').classList.add('hidden');
      }
      if (valid) {
        alert('Gracias — tu mensaje ha sido enviado (simulado). Nos contactaremos pronto.');
        form.reset();
      }
    });