// ====== Settings: غيّر الرقم والأسعار حسب أسعارك ======
const WHATSAPP_NUMBER = '201140790696'; // رقمك بصيغة دولية بدون + أو أصفار

// ====== Languages: edit the texts here (en = English, ar = Arabic) ======
const I18N = {
  en: {
    langName: 'English', currency: 'EGP', freefire: 'Free Fire', pubg: 'PUBG Mobile',
    home: 'Home', shop: 'Our shop', contact: 'Contact', about: 'About', cart: 'Cart',
    welcome: 'Welcome to el9ysar store!', h1: 'Best game top-up site ever!',
    para: 'Top up Free Fire diamonds and PUBG Mobile UC in minutes. Pick a pack, enter your Player ID, and we confirm your order on WhatsApp.',
    searchPh: 'Start typing...', searchAria: 'Search packs', search: 'Search',
    trendingSmall: 'Trending', trendingH: 'Trending Games', viewAll: 'View all', all: 'All',
    aboutH: 'About us',
    aboutP: 'el9ysar store tops up your game accounts quickly and securely. Send your order, and we reply on WhatsApp with the confirmation.',
    yourOrder: 'Your order', close: 'Close cart', openCart: 'Open cart', total: 'Total',
    playerId: 'Player ID', playerIdPh: 'Enter your game ID', yourName: 'Your name', namePh: 'Name',
    checkout: 'Send order on WhatsApp', footer: '© 2026 el9ysar store. All Rights Reserved.',
    noMatch: 'No packs match your search.', emptyCart: 'Your cart is empty. Pick a pack to start.',
    addBtn: 'Add to cart', added: 'Added ✓', dec: 'Remove one', inc: 'Add one',
    errCart: 'Add at least one pack to your cart.',
    errId: 'Enter a valid Player ID (numbers only).', errName: 'Enter your name.',
    waNew: 'New order', waName: 'Name', waId: 'Player ID', waTotal: 'Total',
  },
  ar: {
    langName: 'العربية', currency: 'ج.م', freefire: 'فري فاير', pubg: 'ببجي موبايل',
    home: 'الرئيسية', shop: 'متجرنا', contact: 'تواصل معنا', about: 'من نحن', cart: 'السلة',
    welcome: 'أهلاً بك في متجر el9ysar!', h1: 'أفضل موقع لشحن الألعاب!',
    para: 'اشحن جواهر فري فاير وشدات ببجي موبايل في دقائق. اختر الباقة، اكتب رقم اللاعب، ونؤكد طلبك على واتساب.',
    searchPh: 'ابدأ الكتابة...', searchAria: 'ابحث عن الباقات', search: 'بحث',
    trendingSmall: 'الأكثر رواجاً', trendingH: 'الألعاب الرائجة', viewAll: 'عرض الكل', all: 'الكل',
    aboutH: 'من نحن',
    aboutP: 'يشحن متجر el9ysar حسابات ألعابك بسرعة وأمان. أرسل طلبك وسنرد عليك على واتساب بالتأكيد.',
    yourOrder: 'طلبك', close: 'إغلاق السلة', openCart: 'فتح السلة', total: 'الإجمالي',
    playerId: 'رقم اللاعب (ID)', playerIdPh: 'اكتب رقم اللاعب', yourName: 'اسمك', namePh: 'الاسم',
    checkout: 'أرسل الطلب على واتساب', footer: '© 2026 متجر el9ysar. جميع الحقوق محفوظة.',
    noMatch: 'لا توجد باقات مطابقة لبحثك.', emptyCart: 'سلتك فارغة. اختر باقة للبدء.',
    addBtn: 'أضف إلى السلة', added: 'تمت الإضافة ✓', dec: 'إزالة واحدة', inc: 'إضافة واحدة',
    errCart: 'أضف باقة واحدة على الأقل إلى السلة.',
    errId: 'أدخل رقم لاعب صحيح (أرقام فقط).', errName: 'أدخل اسمك.',
    waNew: 'طلب جديد', waName: 'الاسم', waId: 'رقم اللاعب', waTotal: 'الإجمالي',
  },
};
let lang = window.__lang || 'en';
const tr = (k) => I18N[lang][k];
const gname = (g) => tr(g);
const pname = (p) => (lang === 'ar' && p.ar) || p.name;
// accept Arabic-Indic digits (٠١٢...) in the Player ID
const ascii = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

const PRODUCTS = [
  { id: 'ff-100', game: 'freefire', name: '100 Diamonds', ar: '100 جوهرة', price: 55, icon: '💎' },
  { id: 'ff-310', game: 'freefire', name: '310 Diamonds', ar: '310 جواهر', price: 165, icon: '💎' },
  { id: 'ff-520', game: 'freefire', name: '520 Diamonds', ar: '520 جوهرة', price: 270, icon: '💎' },
  { id: 'ff-1060', game: 'freefire', name: '1060 Diamonds', ar: '1060 جوهرة', price: 540, icon: '💎' },
  { id: 'ff-5600', game: 'freefire', name: '5600 Diamonds', ar: '5600 جوهرة', price: 2500, icon: '💎' },
  { id: 'ff-member', game: 'freefire', name: 'Weekly Membership', ar: 'اشتراك أسبوعي', price: 75, icon: '⭐' },
  { id: 'pubg-60', game: 'pubg', name: '60 UC', ar: '60 شدة', price: 50, icon: '🪖' },
  { id: 'pubg-325', game: 'pubg', name: '325 UC', ar: '325 شدة', price: 250, icon: '🪖' },
  { id: 'pubg-660', game: 'pubg', name: '660 UC', ar: '660 شدة', price: 500, icon: '🪖' },
  { id: 'pubg-1800', game: 'pubg', name: '1800 UC', ar: '1800 شدة', price: 1250, icon: '🪖' },
  { id: 'pubg-3850', game: 'pubg', name: '3850 UC', ar: '3850 شدة', price: 2500, icon: '🪖' },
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
      (!q || [p.name, p.ar, I18N.en[p.game], I18N.ar[p.game]].join(' ').toLowerCase().includes(q))
  );

  if (!list.length) {
    grid.innerHTML = `<p class="empty">${tr('noMatch')}</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="card ${p.game}">
        <div class="thumb" aria-hidden="true">${p.icon}</div>
        <div class="body">
          <span class="game">${gname(p.game)}</span>
          <h3>${pname(p)}</h3>
          <span class="price">${p.price} ${tr('currency')}</span>
          <button type="button" data-add="${p.id}">${tr('addBtn')}</button>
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
          <span>${gname(i.game)} – ${pname(i)}</span>
          <span class="qty">
            <button type="button" data-dec="${i.id}" aria-label="${tr('dec')}">−</button>
            ${i.qty}
            <button type="button" data-inc="${i.id}" aria-label="${tr('inc')}">+</button>
          </span>
        </li>`
        )
        .join('')
    : `<li>${tr('emptyCart')}</li>`;
}

function openCart(open) {
  $('drawer').hidden = !open;
  $('overlay').hidden = !open;
}

function checkout() {
  const items = cartItems();
  const id = ascii($('playerId').value.trim());
  const name = $('playerName').value.trim();
  const err = $('formError');

  if (!items.length) return (err.textContent = tr('errCart'));
  if (!/^\d{5,15}$/.test(id)) return (err.textContent = tr('errId'));
  if (!name) return (err.textContent = tr('errName'));
  err.textContent = '';

  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  const lines = items.map((i) => `- ${gname(i.game)}: ${pname(i)} x${i.qty}`).join('\n');
  const msg = `${tr('waNew')}\n${tr('waName')}: ${name}\n${tr('waId')}: ${id}\n${lines}\n${tr('waTotal')}: ${total} ${tr('currency')}`;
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

// ====== Language switch ======
function applyLang() {
  const d = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = d[el.dataset.i18n]));
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = d[el.dataset.i18nPh]));
  document
    .querySelectorAll('[data-i18n-aria]')
    .forEach((el) => el.setAttribute('aria-label', d[el.dataset.i18nAria]));
  $('langBtn').textContent = I18N[lang === 'ar' ? 'en' : 'ar'].langName; // shows the other language
  $('formError').textContent = '';
  renderProducts();
  renderCart();
}
$('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try {
    localStorage.setItem('lang', lang);
  } catch (e) {}
  applyLang();
});

applyLang();
