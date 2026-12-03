document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Adaptive header contrast on scroll
  const siteHeader = document.getElementById('siteHeader');
  const heroSection = document.getElementById('hero');

  const updateHeaderState = () => {
    if (!siteHeader || !heroSection) return;
    const threshold = heroSection.offsetHeight - 90;
    siteHeader.classList.toggle('scrolled', window.scrollY > threshold);
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  // Split-screen navigation drawer
  const menuTrigger = document.getElementById('menuTrigger');
  const drawerClose = document.getElementById('drawerClose');
  const navDrawer = document.getElementById('navDrawer');

  const setDrawer = (open) => {
    if (!navDrawer || !menuTrigger) return;
    navDrawer.classList.toggle('open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    menuTrigger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuTrigger) menuTrigger.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));

  if (navDrawer) {
    navDrawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });

  // Scroll-triggered editorial reveals
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Cost savings calculator (up to 70% operating cost saved)
  const staffRange = document.getElementById('staffRange');
  const costRange = document.getElementById('costRange');
  const staffCountDisplay = document.getElementById('staffCountDisplay');
  const seatCostDisplay = document.getElementById('seatCostDisplay');
  const currentAnnual = document.getElementById('currentAnnual');
  const annualSavings = document.getElementById('annualSavings');

  const formatUSD = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const updateCalc = () => {
    if (!staffRange || !costRange) return;
    const seats = Number(staffRange.value);
    const monthly = Number(costRange.value);
    const yearly = seats * monthly * 12;
    const savings = yearly * 0.7;

    staffCountDisplay.textContent = `${seats} Staff`;
    seatCostDisplay.textContent = formatUSD(monthly);
    currentAnnual.textContent = formatUSD(yearly);
    annualSavings.textContent = formatUSD(savings);
  };

  if (staffRange && costRange) {
    staffRange.addEventListener('input', updateCalc);
    costRange.addEventListener('input', updateCalc);
    updateCalc();
  }

  // Onboarding form handling
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dealerName = document.getElementById('dealerName').value.trim();
      const dealership = document.getElementById('dealership').value.trim();
      const email = document.getElementById('email').value.trim();
      const contactNumber = document.getElementById('contactNumber').value.trim();

      if (!dealerName || !dealership || !email || !email.includes('@') || !contactNumber) {
        formMessage.textContent = 'Please enter your name, dealership, valid work email, and contact number.';
        formMessage.className = 'form-feedback error';
        return;
      }

      formMessage.textContent = `Thank you, ${dealerName}. Your 42–72 hr onboarding request for ${dealership} is confirmed.`;
      formMessage.className = 'form-feedback success';
      contactForm.reset();
    });
  }
});
