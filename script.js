/* Bagora — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Product filter. A filter can be a group (ladies, men, kids, school)
//    or a single category (tote, shoulder, crossbody, laptop, ...).
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
function filterProducts(value) {
  products.forEach(p => {
    p.hidden = !(value === 'all' || p.dataset.group === value || p.dataset.sub === value);
  });
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === value));
}
filterButtons.forEach(b => b.addEventListener('click', () => filterProducts(b.dataset.filter)));
// Category cards and "View all" links apply a filter before scrolling to the shop
document.querySelectorAll('a[data-filter]').forEach(a =>
  a.addEventListener('click', () => filterProducts(a.dataset.filter)));

// 3. Add to cart: updates the counter and pre-selects the bag in the order form
const cartCount = document.getElementById('cart-count');
const select = document.getElementById('product-select');
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
  cartCount.textContent = ++count;
  const name = btn.closest('.product').querySelector('h3').textContent;
  [...select.options].forEach(o => { if (o.text === name) select.value = o.text; });
  const old = btn.innerHTML;
  btn.textContent = 'Added ✓';
  setTimeout(() => (btn.innerHTML = old), 1200);
}));

// 4. Wishlist heart
document.querySelectorAll('.wish').forEach(btn => btn.addEventListener('click', () => {
  const on = btn.classList.toggle('on');
  btn.innerHTML = on ? '&#9829;' : '&#9825;';
}));

// 5. Highlight the menu link of the section being viewed
const links = document.querySelectorAll('.main-nav a');
const ids = ['home', 'shop', 'categories', 'about', 'reviews', 'contact'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));

// 6. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
