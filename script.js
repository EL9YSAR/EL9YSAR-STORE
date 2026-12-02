// ====== Settings: غيّر الرقم والأسعار حسب أسعارك ======
const WHATSAPP_NUMBER = '201140790696'; // رقمك بصيغة دولية بدون + أو أصفار
const CURRENCY = 'EGP';

const GAMES = { freefire: 'Free Fire', pubg: 'PUBG Mobile' };

const PRODUCTS = [
  { id: 'ff-100', game: 'freefire', name: '100 Diamonds', price: 55, icon: '💎' },
  { id: 'ff-310', game: 'freefire', name: '310 Diamonds', price: 165, icon: '💎' },
  { id: 'ff-520', game: 'freefire', name: '520 Diamonds', price: 270, icon: '💎' },
  { id: 'ff-1060', game: 'freefire', name: '1060 Diamonds', price: 540, icon: '💎' },
  { id: 'ff-5600', game: 'freefire', name: '5600 Diamonds', price: 2500, icon: '💎' },
  { id: 'ff-member', game: 'freefire', name: 'Weekly Membership', price: 75, icon: '⭐' },
  { id: 'pubg-60', game: 'pubg', name: '60 UC', price: 50, icon: '🪖' },
  { id: 'pubg-325', game: 'pubg', name: '325 UC', price: 250, icon: '🪖' },
  { id: 'pubg-660', game: 'pubg', name: '660 UC', price: 500, icon: '🪖' },
  { id: 'pubg-1800', game: 'pubg', name: '1800 UC', price: 1250, icon: '🪖' },
  { id: 'pubg-3850', game: 'pubg', name: '3850 UC', price: 2500, icon: '🪖' },
];

let activeGame = 'all';
let query = '';
const cart = {}; // id -> qty

const $ = (id) => document.getElementById(id);
const grid = $('productGrid');

function renderProducts() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (activeGame === 'all' || p.game === activeGame) &&
      (!q || (p.name + ' ' + GAMES[p.game]).toLowerCase().includes(q))
  );

  if (!list.length) {
    grid.innerHTML = '<p class="empty">No packs match your search.</p>';
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="card ${p.game}">
        <div class="thumb" aria-hidden="true">${p.icon}</div>
        <div class="body">
          <span class="game">${GAMES[p.game]}</span>
          <h3>${p.name}</h3>
          <span class="price">${p.price} ${CURRENCY}</span>
          <button type="button" data-add="${p.id}">Add to cart</button>
        </div>
      </article>`
    )
    .join('');
}

function cartItems() {
  return Object.entries(cart).map(([id, qty]) => ({
    ...PRODUCTS.find((p) => p.id === id),
    qty,
  }));
}

function renderCart() {
  const items = cartItems();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  $('cartCount').textContent = count;
  const fc = $('floatCount'); // optional: only exists in the newer index.html
  if (fc) {
    fc.textContent = count;
    fc.classList.toggle('show', count > 0);
  }
  $('cartTotal').textContent = total;
  $('cartList').innerHTML = items.length
    ? items
        .map(
          (i) => `
        <li>
          <span>${GAMES[i.game]} – ${i.name}</span>
          <span class="qty">
            <button type="button" data-dec="${i.id}" aria-label="Remove one">−</button>
            ${i.qty}
            <button type="button" data-inc="${i.id}" aria-label="Add one">+</button>
          </span>
        </li>`
        )
        .join('')
    : '<li>Your cart is empty. Pick a pack to start.</li>';
}

function openCart(open) {
  $('drawer').hidden = !open;
  $('overlay').hidden = !open;
}

function checkout() {
  const items = cartItems();
  const id = $('playerId').value.trim();
  const name = $('playerName').value.trim();
  const err = $('formError');

  if (!items.length) return (err.textContent = 'Add at least one pack to your cart.');
  if (!/^\d{5,15}$/.test(id)) return (err.textContent = 'Enter a valid Player ID (numbers only).');
  if (!name) return (err.textContent = 'Enter your name.');
  err.textContent = '';

  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  const lines = items.map((i) => `- ${GAMES[i.game]}: ${i.name} x${i.qty}`).join('\n');
  const msg = `New order\nName: ${name}\nPlayer ID: ${id}\n${lines}\nTotal: ${total} ${CURRENCY}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ====== Events ======
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.dataset.add) {
    cart[t.dataset.add] = (cart[t.dataset.add] || 0) + 1;
    renderCart();
    // with animations on, the item flies to the floating cart instead; otherwise open the drawer as before
    if (!document.documentElement.classList.contains('anim')) openCart(true);
  }
  if (t.dataset.inc) {
    cart[t.dataset.inc]++;
    renderCart();
  }
  if (t.dataset.dec) {
    if (--cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec];
    renderCart();
  }
  if (t.dataset.viewall !== undefined) {
    activeGame = 'all';
    query = '';
    $('searchInput').value = '';
    document
      .querySelectorAll('.tab')
      .forEach((b) => b.classList.toggle('active', b.dataset.game === 'all'));
    renderProducts();
    $('products').scrollIntoView({ behavior: 'smooth' });
  }
  if (t.classList.contains('tab')) {
    activeGame = t.dataset.game;
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === t));
    renderProducts();
  }
});

$('cartBtn').addEventListener('click', () => openCart(true));
if ($('floatCart')) $('floatCart').addEventListener('click', () => openCart(true));
$('closeCart').addEventListener('click', () => openCart(false));
$('overlay').addEventListener('click', () => openCart(false));
$('checkoutBtn').addEventListener('click', checkout);
document.addEventListener('keydown', (e) => e.key === 'Escape' && openCart(false));

function doSearch() {
  query = $('searchInput').value;
  renderProducts();
  $('products').scrollIntoView({ behavior: 'smooth' });
}
$('searchBtn').addEventListener('click', doSearch);
$('searchInput').addEventListener('keydown', (e) => e.key === 'Enter' && doSearch());

renderProducts();
renderCart();
