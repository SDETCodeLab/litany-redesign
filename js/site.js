(() => {
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menus */
  const header = $('.header');
  const megaToggle = $('.mega-toggle');
  const mega = $('#mega');
  const menuToggle = $('.menu-toggle');
  const menu = $('#menu');
  const behindMenu = $$('main, .footer, .action-bar');

  const setMega = (open) => {
    mega.hidden = !open;
    megaToggle.setAttribute('aria-expanded', open);
    header.classList.toggle('is-mega', open);
  };
  const setMenu = (open) => {
    menu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', open);
    menuToggle.textContent = open ? 'Close' : 'Menu';
    header.classList.toggle('is-menu', open);
    root.classList.toggle('has-menu', open);
    behindMenu.forEach((el) => { el.inert = open; });
  };
  // The fixed header takes a solid, slimmer form once the page moves.
  const setStuck = () => header.classList.toggle('is-stuck', scrollY > 24);
  addEventListener('scroll', setStuck, { passive: true });
  setStuck();

  megaToggle.addEventListener('click', () => setMega(mega.hidden));
  menuToggle.addEventListener('click', () => setMenu(menu.hidden));
  mega.addEventListener('click', (e) => { if (e.target.closest('a')) setMega(false); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!mega.hidden && !header.contains(e.target)) setMega(false); });
  header.addEventListener('focusout', (e) => { if (!mega.hidden && e.relatedTarget && !header.contains(e.relatedTarget)) setMega(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!mega.hidden) { setMega(false); megaToggle.focus(); }
    if (!menu.hidden) { setMenu(false); menuToggle.focus(); }
  });
  matchMedia('(min-width: 1100px)').addEventListener('change', () => { setMega(false); setMenu(false); });

  /* Motion: one switch stops the film, the carousel and the entrances */
  let still = reduced;
  const film = $('[data-film]');
  const motionToggle = $('[data-motion-toggle]');
  const animations = new Set();
  const pauseLabel = motionToggle?.textContent;

  const applyMotion = () => {
    root.classList.toggle('calm', still);
    if (motionToggle) motionToggle.textContent = still ? pauseLabel.replace('Pause', 'Play') : pauseLabel;
    if (film) {
      if (still) film.pause();
      else {
        if (!film.src) film.src = innerWidth <= 960 && film.dataset.srcSmall ? film.dataset.srcSmall : film.dataset.src;
        film.play().catch(() => {}); // Autoplay can be refused, for example in low power mode; the poster stays.
      }
    }
    if (still) animations.forEach((a) => a.finish());
  };
  motionToggle?.addEventListener('click', () => { still = !still; applyMotion(); });

  /* Carousel: the first slide is repeated at the end so it always moves forward */
  const carousel = $('.carousel');
  if (carousel) {
    const track = $('.carousel-track', carousel);
    const slides = $$('.slide', track);
    const dots = $$('.dots button', carousel);
    const count = slides.length;
    const repeat = slides[0].cloneNode(true);
    $('img', repeat).alt = '';
    track.append(repeat);
    const all = [...slides, repeat];
    let index = 0;
    let held = false;

    const show = (next, animate = !reduced) => {
      index = next;
      track.style.transition = animate ? 'transform .7s cubic-bezier(.3,0,.2,1)' : 'none';
      track.style.transform = `translateX(-${index * 100}%)`;
      all.forEach((s, i) => { s.inert = i !== index; });
      dots.forEach((d, i) => d.setAttribute('aria-current', i === index % count));
    };
    const move = (step) => {
      if (index === count) { show(0, false); track.getBoundingClientRect(); }
      if (step < 0 && index === 0) { show(count, false); track.getBoundingClientRect(); }
      show(index + step);
    };
    track.addEventListener('transitionend', (e) => { if (e.target === track && index === count) show(0, false); });
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    carousel.addEventListener('mouseenter', () => { held = true; });
    carousel.addEventListener('mouseleave', () => { held = false; });
    carousel.addEventListener('focusin', (e) => { held = e.target.matches(':focus-visible'); });
    carousel.addEventListener('focusout', () => { held = false; });
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const distance = e.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
    });
    setInterval(() => { if (!still && !held && !document.hidden && menu.hidden && mega.hidden) move(1); }, 5000);
    show(0, false);
  }

  /* Specialities: one panel open at a time */
  const panels = $$('.panel-item');
  panels.forEach((panel) => $('button', panel).addEventListener('click', () => {
    panels.forEach((p) => {
      p.classList.toggle('is-open', p === panel);
      $('button', p).setAttribute('aria-expanded', p === panel);
    });
  }));

  /* Services: mark the section being read */
  const tabs = $('.tabs');
  if (tabs) {
    const links = new Map($$('a', tabs).map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      const a = links.get(target.id);
      if (!isIntersecting) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'true');
      tabs.scrollTo({ left: a.offsetLeft - tabs.offsetLeft - 24, behavior: reduced ? 'auto' : 'smooth' });
    }), { rootMargin: '-35% 0px -64%' });
    links.forEach((a, id) => spy.observe(document.getElementById(id)));
  }

  /* Tank level */
  const tank = $('.tank-level');
  if (tank) {
    const buttons = $$('.segmented button', tank);
    buttons.forEach((b) => b.addEventListener('click', () => {
      tank.dataset.level = b.value;
      buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));
  }

  /* Project filters */
  const filters = $('[data-filters]');
  if (filters) {
    const cards = $$('.project');
    const update = () => {
      const chosen = [...new FormData(filters)].filter(([, value]) => value);
      let shown = 0;
      cards.forEach((card) => {
        const match = chosen.every(([name, value]) => card.dataset[name].split('|').includes(value));
        card.hidden = !match;
        shown += match;
      });
      $$('[data-project-group]').forEach((group) => { group.hidden = !$('.project:not([hidden])', group); });
      $('.filter-count').textContent = `Showing ${shown} of ${cards.length} projects`;
      $('.no-projects').hidden = shown > 0;
    };
    filters.addEventListener('change', update);
    filters.addEventListener('reset', () => setTimeout(update));
    filters.addEventListener('submit', (e) => e.preventDefault());
    update(); // Browsers can restore earlier choices when someone comes back to the page.
  }

  /* Contact form */
  $$('[data-form]').forEach((form) => {
    const sent = $('.form-sent', form.parentElement);
    const status = $('.form-status', form);
    const submit = $('[type=submit]', form);
    const required = $$('[required]', form);
    form.noValidate = true;

    const problem = (input) => {
      const label = $(`label[for="${input.id}"]`, form).textContent;
      if (!input.value.trim()) return `${label} is required.`;
      if (input.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim())) return 'Enter a valid email.';
      return '';
    };
    const mark = (input, message) => {
      const error = $(`#e-${input.name}`, form);
      error.textContent = message;
      error.hidden = !message;
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    };
    required.forEach((input) => input.addEventListener('input', () => { if (input.hasAttribute('aria-invalid')) mark(input, problem(input)); }));

    const done = (title, text) => {
      $('h3', sent).textContent = title;
      $('p', sent).textContent = text;
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    };
    $('button', sent).addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      sent.hidden = true;
      required[0].focus();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.hidden = true;
      required.forEach((input) => mark(input, problem(input)));
      const first = required.find((input) => input.hasAttribute('aria-invalid'));
      if (first) { first.focus(); return; }

      const action = form.getAttribute('action');
      if (action.startsWith('mailto:')) {
        const data = new FormData(form);
        const lines = $$('label', form).map((l) => [l.textContent.replace(' (optional)', ''), data.get($(`#${l.htmlFor}`, form).name)])
          .filter(([label, value]) => value && label !== 'Subject' && label !== 'Message').map(([label, value]) => `${label}: ${value}`);
        const body = `${data.get('message')}\r\n\r\n${lines.join('\r\n')}`;
        location.href = `${action}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
        done('Your message is ready to send', `Your email app should open with the message filled in. Press send there to reach us. If nothing opened, email ${form.dataset.email}.`);
        return;
      }
      submit.disabled = true;
      try {
        const response = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error(response.status);
        done('Thank you for reaching us.', 'We will get back to you at the earliest to the email you provided.');
      } catch {
        status.textContent = `Failed to send your mail. Try again, or email ${form.dataset.email}.`;
        status.hidden = false;
      } finally {
        submit.disabled = false;
      }
    });
  });

  /* Entrances on the home page. Nothing is hidden in the CSS, so content shows even if this never runs. */
  const animate = (el, frames, duration, delay = 0, paused = false) => {
    const a = el.animate(frames, { duration, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    if (paused) a.pause();
    animations.add(a);
    a.finished.then(() => animations.delete(a), () => {});
    return a;
  };
  const frames = {
    rise: [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
    wipe: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }],
    up: [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }],
  };
  const drawLine = (el) => [{ width: 0 }, { width: `${el.offsetWidth}px` }];

  const countUp = (el) => {
    const text = el.textContent;
    const [, digits, rest] = text.match(/^(\d+)(.*)$/);
    const start = performance.now();
    const step = (now) => {
      const p = still ? 1 : Math.min(1, (now - start) / 1100);
      el.textContent = p === 1 ? text : Math.round(digits * (1 - (1 - p) ** 3)) + rest;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const hero = $('.hero');
  if (hero && !reduced && !location.hash) {
    animate($('.hero-welcome', hero), frames.rise, 700, 50);
    animate($('h1', hero), frames.rise, 800, 150);
    animate($('.leader', hero), drawLine($('.leader', hero)), 1100, 450);
    $$('.buttons, .carousel', hero).forEach((el, i) => animate(el, frames.rise, 800, 750 + i * 150));

    // Hold each item at its first frame when its edge appears, then play once enough of it is in view.
    const waiting = new Map();
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      entries.filter((e) => e.isIntersecting).forEach(({ target, intersectionRatio, intersectionRect }) => {
        const count = target.matches('[data-count]');
        if (!count && !waiting.has(target) && !still) {
          const leader = target.matches('.leader');
          const kind = frames[target.dataset.reveal] ? target.dataset.reveal : 'wipe';
          const held = animate(target, leader ? drawLine(target) : frames[kind], leader ? 900 : 800, 0, true);
          waiting.set(target, held);
          setTimeout(() => { if (waiting.has(target)) held.play(); }, 1200); // Never leave a barely visible item held back.
        }
        if (intersectionRatio < 0.15 && intersectionRect.height < 120) return;
        observer.unobserve(target);
        if (still) return;
        if (count) { countUp(target); return; }
        const a = waiting.get(target);
        a.effect.updateTiming({ delay: order++ * 90 });
        a.play();
        waiting.delete(target);
      });
    }, { threshold: [0, 0.15, 0.3] });
    $$('main [data-reveal], main .mosaic > *, main .leader, main [data-count]')
      .filter((el) => !hero.contains(el) && !el.closest('.panel-detail'))
      .forEach((el) => observer.observe(el));
  }

  applyMotion();
})();
