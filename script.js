// scroll reveal
  const sections = document.querySelectorAll('.menu-section');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('is-visible'); }
    });
  }, { threshold:.15 });
  sections.forEach(s=>io.observe(s));

  // nav active state
  const navLinks = document.querySelectorAll('#menu-nav a');
  const navObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`#menu-nav a[href="#${id}"]`);
      if(entry.isIntersecting){
        navLinks.forEach(l=>l.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(s=>navObserver.observe(s));

  // reservation form -> opens a pre-filled email to the restaurant
  const reserveForm = document.getElementById('reserveForm');
  if(reserveForm){
    reserveForm.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(reserveForm);
      const name = data.get('name');
      const phone = data.get('phone');
      const date = data.get('date');
      const time = data.get('time');
      const guests = data.get('guests');
      const notes = data.get('notes') || '—';

      const subject = encodeURIComponent('درخواست رزرو میز - ' + name);
      const body = encodeURIComponent(
        'نام: ' + name + '\n' +
        'شماره تماس: ' + phone + '\n' +
        'تاریخ: ' + date + '\n' +
        'ساعت: ' + time + '\n' +
        'تعداد نفرات: ' + guests + '\n' +
        'توضیحات: ' + notes
      );

      const note = document.getElementById('formNote');
      if(note) note.textContent = 'در حال باز شدن ایمیل برای ارسال درخواست...';

      window.location.href = 'mailto:info@divan-restaurant.ir?subject=' + subject + '&body=' + body;
    });
  }