// ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const body = document.body;
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  const createShootingStar = (delay, top) => {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.setProperty('--shooting-delay', `${delay}s`);
    star.style.top = `${top}%`;
    body.appendChild(star);
  };

  createShootingStar(0, 16);
  createShootingStar(4, 24);

  // ---- Theme toggle with sun/moon ----
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('theme');
  const initialIsDay = storedTheme ? storedTheme === 'day' : false;

  const applyTheme = (isDay) => {
    body.classList.toggle('day', isDay);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', isDay ? 'true' : 'false');
    }
    localStorage.setItem('theme', isDay ? 'day' : 'night');
  };

  const toggleTheme = () => {
    const isDay = !body.classList.contains('day');
    applyTheme(isDay);
  };

  themeToggle?.addEventListener('click', toggleTheme);

  themeToggle?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTheme();
    }
  });

  // ---- Sun/moon ornament also toggles theme, if present on the page ----
  const sunMoon = document.querySelector('.sun-moon');
  sunMoon?.addEventListener('click', toggleTheme);

  applyTheme(initialIsDay);

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---- Terminal type animation ----
  const termBody = document.getElementById('termBody');
  const script = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'sanskriti — B.Tech CSE, AI/ML' },
    { type: 'cmd', text: 'cat skills.txt' },
    { type: 'out', text: 'Python · scikit-learn · Pandas · NumPy · Matplotlib' },
    { type: 'cmd', text: 'cat internship.txt' },
    { type: 'out', text: 'NIT Jalandhar — Human Activity Recognition using Wi-Fi Sensing' },
    { type: 'cmd', text: './run_portfolio.sh' },
    { type: 'out', text: 'Loading projects... done.' },
  ];

  function typeLine(el, text, speed, cb) {
    let i = 0;
    (function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else if (cb) cb();
    })();
  }

  function runTerminal(lines, idx) {
    if (!termBody) return;
    if (idx >= lines.length) {
      const cursorLine = document.createElement('div');
      cursorLine.className = 'line';
      cursorLine.innerHTML = '<span class="prompt">$</span> <span class="cursor"></span>';
      termBody.appendChild(cursorLine);
      return;
    }
    const item = lines[idx];
    const lineEl = document.createElement('div');
    lineEl.className = 'line';
    if (item.type === 'cmd') {
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '$ ';
      const textSpan = document.createElement('span');
      textSpan.className = 'out';
      lineEl.appendChild(prompt);
      lineEl.appendChild(textSpan);
      termBody.appendChild(lineEl);
      typeLine(textSpan, item.text, 45, () => runTerminal(lines, idx + 1));
    } else {
      lineEl.classList.add('out');
      termBody.appendChild(lineEl);
      typeLine(lineEl, item.text, 15, () => setTimeout(() => runTerminal(lines, idx + 1), 250));
    }
  }
  if (termBody) {
    runTerminal(script, 0);
  }

  // ---- Contact form validation ----
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  function validateField(fieldId, inputEl, validatorFn) {
    const field = document.getElementById(fieldId);
    const valid = validatorFn(inputEl.value.trim());
    field.classList.toggle('invalid', !valid);
    return valid;
  }

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  if (form && formStatus && nameInput && emailInput && messageInput) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      formStatus.classList.remove('show');

      const validName = validateField('nameField', nameInput, (v) => v.length > 0);
      const validEmail = validateField('emailField', emailInput, isValidEmail);
      const validMessage = validateField('messageField', messageInput, (v) => v.length >= 10);

      if (validName && validEmail && validMessage) {
        formStatus.classList.add('show');
        form.reset();
        [nameInput, emailInput, messageInput].forEach(el => {
          el.closest('.field').classList.remove('invalid');
        });
      }
    });

    // live re-validate on input once a field has been marked invalid
    [nameInput, emailInput, messageInput].forEach(el => {
      el.addEventListener('input', () => {
        const field = el.closest('.field');
        if (field.classList.contains('invalid')) {
          if (el === nameInput) validateField('nameField', nameInput, (v) => v.trim().length > 0);
          if (el === emailInput) validateField('emailField', emailInput, (v) => isValidEmail(v.trim()));
          if (el === messageInput) validateField('messageField', messageInput, (v) => v.trim().length >= 10);
        }
      });
    });
  }
