// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});


// Smooth scroll (offset for fixed header)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// Fade-up on scroll
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));


// Moments strip: drag to scroll
const momentsStrip = document.querySelector('.moments-strip');
if (momentsStrip) {
  let isDown = false, startX, scrollLeft;
  momentsStrip.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - momentsStrip.offsetLeft;
    scrollLeft = momentsStrip.scrollLeft;
  });
  momentsStrip.addEventListener('mouseleave', () => { isDown = false; });
  momentsStrip.addEventListener('mouseup', () => { isDown = false; });
  momentsStrip.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - momentsStrip.offsetLeft;
    momentsStrip.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });
}


// Marquee: duplicate track for seamless loop
const track = document.querySelector('.marquee-track');
if (track) {
  track.innerHTML += track.innerHTML;
}
