document.addEventListener('DOMContentLoaded', () => {
  const timeline = document.querySelector('.timeline');
  if (!timeline || !('IntersectionObserver' in window)) return;

  const items = timeline.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-active');
      else entry.target.classList.remove('is-active');
    });
  }, { rootMargin: '-15% 0px -15% 0px', threshold: 0.1 });

  items.forEach(item => observer.observe(item));
});
