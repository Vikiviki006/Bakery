// Scroll to Menu on Button Click
function scrollToMenu() {
  const el = document.getElementById('menu');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Dark mode toggle
function initDarkToggle() {
  const btn = document.getElementById('darkToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

// Dynamic menu population
function populateMenu() {
  const data = [
    { title: 'Chocolate Cake', price: '$12.99', img: 'https://source.unsplash.com/600x400/?chocolate-cake' },
    { title: 'Fresh Bread', price: '$4.99', img: 'https://source.unsplash.com/600x400/?bread' },
    { title: 'Vanilla Cupcake', price: '$2.99', img: 'https://source.unsplash.com/600x400/?cupcake' },
    { title: 'Blueberry Muffin', price: '$3.49', img: 'https://source.unsplash.com/600x400/?muffin' },
    { title: 'Cinnamon Roll', price: '$3.99', img: 'https://source.unsplash.com/600x400/?cinnamon-roll' },
    { title: 'Lemon Tart', price: '$5.49', img: 'https://source.unsplash.com/600x400/?lemon-tart' }
  ];

  const container = document.getElementById('menu-items');
  if (!container) return;

  container.innerHTML = data.map(item => `
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-center">
      <img src="${item.img}" alt="${item.title}" class="w-full h-40 object-cover rounded-md">
      <h3 class="mt-3 font-semibold text-gray-800 dark:text-gray-100">${item.title}</h3>
      <p class="text-orange-600 mt-2">${item.price}</p>
    </div>
  `).join('');
}

// Form Submission Alert
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you! We will get back to you soon.');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  populateMenu();
  initDarkToggle();
  initContactForm();
});
