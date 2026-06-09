const footer = document.querySelector('.site-footer');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      footer.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

observer.observe(footer);
