// メイヘン LP — script.js

document.addEventListener('DOMContentLoaded', () => {

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const panel = item.querySelector('.faq-a');
    btn.addEventListener('click', () => {
      const isOpen = !panel.hidden;
      // close all others
      document.querySelectorAll('.faq-item').forEach((other) => {
        if (other !== item) {
          other.querySelector('.faq-a').hidden = true;
          other.querySelector('.faq-q').classList.remove('open');
        }
      });
      panel.hidden = isOpen;
      btn.classList.toggle('open', !isOpen);
    });
  });

  // "メイヘンが対応できないこと" toggle
  const notCoveredToggle = document.getElementById('notCoveredToggle');
  const notCoveredPanel = document.getElementById('notCoveredPanel');
  if (notCoveredToggle && notCoveredPanel) {
    notCoveredToggle.addEventListener('click', () => {
      const expanded = notCoveredToggle.getAttribute('aria-expanded') === 'true';
      notCoveredToggle.setAttribute('aria-expanded', String(!expanded));
      notCoveredPanel.hidden = expanded;
    });
  }

  // Hide the mobile sticky CTA once the form teaser is in view
  const form = document.getElementById('form-cta');
  const ctaBar = document.querySelector('.mobile-cta-bar');
  if (form && ctaBar && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ctaBar.style.transform = entry.isIntersecting ? 'translateY(100%)' : 'translateY(0)';
        });
      },
      { threshold: 0.1 }
    );
    io.observe(form);
    ctaBar.style.transition = 'transform .25s ease';
  }

  // Header color switch on scroll (Figma note: SP header changes color once
  // scrolled past the hero). On desktop the split-screen right panel scrolls
  // independently of the window, so we listen to whichever is active.
  const header = document.getElementById('header');
  const heroEl = document.querySelector('.mv');
  const lpScroll = document.getElementById('lpScroll');
  if (header) {
    const desktopMQ = window.matchMedia('(min-width: 1024px)');
    const getScrollTop = () =>
      desktopMQ.matches && lpScroll ? lpScroll.scrollTop : (window.scrollY || document.documentElement.scrollTop);
    const scrollThreshold = () => (heroEl ? heroEl.offsetHeight * 0.85 : 420);
    const onHeaderScroll = () => header.classList.toggle('is-scrolled', getScrollTop() > scrollThreshold());
    window.addEventListener('scroll', onHeaderScroll, { passive: true });
    if (lpScroll) lpScroll.addEventListener('scroll', onHeaderScroll, { passive: true });
    onHeaderScroll();
  }
});