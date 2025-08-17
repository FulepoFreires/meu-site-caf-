const menuToggle = document.getElementById('menu-toggle');
const navbar = document.querySelector('.navbar');

menuToggle.onclick = () => {
  navbar.classList.toggle('active');
};

document.querySelectorAll('.navbar a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const id = this.getAttribute('href').replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      
      const header = document.querySelector('.header');
      const headerHeight = header ? header.offsetHeight + 16 : 0;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      navbar.classList.remove('active');
    }
  });
});