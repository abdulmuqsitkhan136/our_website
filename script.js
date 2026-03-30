AOS.init({ duration: 800, once: false, mirror: true });

    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX - 6 + 'px';
      cursor.style.top = e.clientY - 6 + 'px';
    });

    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.getElementById('navLinks');
    menuIcon.addEventListener('click', () => navLinks.classList.toggle('show'));

    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.clientHeight;
        if(pageYOffset >= top && pageYOffset < top + height) current = section.getAttribute('id');
      });
      navItems.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${current}`) link.classList.add('active');
      });
    });

    const form = document.getElementById('alphaForm');
    const formMsg = document.getElementById('formMessage');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      if(!name || !email) {
        formMsg.innerHTML = '<span style="color:#FF4D8C;">❌ Alpha requires name & email.</span>';
        return;
      }
      formMsg.innerHTML = '<span style="color:#2DD4BF;">✅ ALPHA quantum signal received! Our team will contact you within 1 hour with a custom computerized roadmap.</span>';
      form.reset();
      setTimeout(() => formMsg.innerHTML = '', 5000);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth'});
          if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
        }
      });
    });