const products = [
  {
    name: 'Relax',
    price: '8.00 €',
    description: 'Verveine exotique',
    ingredients: 'Huiles végétales saponifiées, verveine exotique, argiles douces.',
    usage: 'Savon quotidien, idéal le soir pour un moment relaxant.',
    category: 'Savons',
    label: 'Douceur'
  },
  {
    name: 'Jardinier',
    price: '8.00 €',
    description: 'Lavande & romarin — argile rouge, graines d’orties & marc de café',
    ingredients: 'Base végétale, lavande fine, romarin, argile rouge, ortie, marc de café.',
    usage: 'Exfoliant doux pour mains et corps après le jardinage.',
    category: 'Savons',
    label: 'Exfoliant'
  },
  {
    name: 'Forestier',
    price: '8.00 €',
    description: 'Cèdre & bois de Siam — charbon végétal',
    ingredients: 'Charbon activé, huiles essentielles de cèdre et siam, base nourrissante.',
    usage: 'Purifiant pour peaux mixtes, convient aussi aux barbes.',
    category: 'Savons'
  },
  {
    name: 'Revigorant',
    price: '8.00 €',
    description: 'Eucalyptus, romarin, genévrier & lavande — argile verte',
    ingredients: 'Argile verte, eucalyptus, romarin, genévrier, lavande.',
    usage: 'Tonifiant sous la douche du matin.',
    category: 'Savons'
  },
  {
    name: 'Bohème',
    price: '8.00 €',
    description: 'Géranium & bois de Hô — argile rouge',
    ingredients: 'Argile rouge, huiles essentielles florales, base beurre végétal.',
    usage: 'Savon floral pour le visage et le corps.',
    category: 'Savons'
  },
  {
    name: 'Tulsi',
    price: '8.00 €',
    description: 'Basilic sacré — au miel',
    ingredients: 'Basilic sacré (tulsi), miel local, huiles d’olive et coco.',
    usage: 'Savon nourrissant à utiliser en hiver.',
    category: 'Savons'
  },
  {
    name: 'Hindi',
    price: '8.00 €',
    description: 'Cannelle, gingembre & patchouli',
    ingredients: 'Cannelle de Ceylan, gingembre, patchouli, beurre de karité.',
    usage: 'Chaud et épicé, parfait pour les saisons fraîches.',
    category: 'Savons'
  },
  {
    name: 'Mojito',
    price: '8.00 €',
    description: 'Menthe & citron vert — argile verte & feuilles de menthe',
    ingredients: 'Feuilles de menthe, argile verte, huiles essentielles citron vert.',
    usage: 'Effet fraîcheur après le sport.',
    category: 'Savons'
  },
  {
    name: "P'tit coup de pouce",
    price: '8.00 €',
    description: 'Pamplemousse & palmarosa — jus de carotte bio & argile jaune',
    ingredients: 'Jus de carotte bio, argile jaune, pamplemousse, palmarosa.',
    usage: 'Coup d’éclat pour peaux fatiguées.',
    category: 'Savons'
  },
  {
    name: 'Pitchoune',
    price: '4.50 €',
    description: 'Pour peaux sensibles — macérat de calendula bio — sans huiles essentielles',
    ingredients: 'Macérat de calendula bio, huile d’olive, beurre de karité.',
    usage: 'Convient aux enfants et peaux très sensibles.',
    category: 'Savons',
    label: 'Peaux sensibles'
  },
  {
    name: 'Routard (Savon)',
    price: '9.00 €',
    description: 'Savon tout-en-un : lavande, tea tree, romarin, vétiver & patchouli — huile d’amande bio',
    ingredients: 'Huile d’amande bio, lavande, tea tree, romarin, vétiver, patchouli.',
    usage: 'Tout-en-un corps, barbe, cuir chevelu. Idéal voyage.',
    category: 'Savons',
    label: 'Tout-en-un'
  },
  {
    name: 'Shampoing à la bière',
    price: '9.00 €',
    description: 'Pamplemousse, ylang ylang & cèdre — enrichi à l’huile d’argan bio',
    ingredients: 'Bière artisanale, huile d’argan bio, pamplemousse, ylang ylang, cèdre.',
    usage: 'Fortifie les cheveux et apporte du volume.',
    category: 'Shampoings'
  },
  {
    name: 'Shampoing à l’ancienne',
    price: '9.00 €',
    description: 'Romarin — enrichi à l’huile de jojoba bio',
    ingredients: 'Huile de jojoba bio, romarin frais, base saponifiée douce.',
    usage: 'Cuir chevelu équilibré, usage fréquent.',
    category: 'Shampoings'
  },
  {
    name: 'Mèche Rebelle',
    price: '9.00 €',
    description: 'Lavande, genévrier & citron — enrichi au beurre de mangue bio',
    ingredients: 'Beurre de mangue bio, lavande, genévrier, citron.',
    usage: 'Discipline les boucles, finition brillante.',
    category: 'Shampoings'
  },
  {
    name: 'Routard (Shampoing)',
    price: '9.00 €',
    description: 'Même recette que le savon tout-en-un',
    ingredients: 'Lavande, tea tree, romarin, vétiver, patchouli, huile d’amande bio.',
    usage: 'Baroudeur : cheveux, barbe et corps.',
    category: 'Shampoings'
  },
  {
    name: "P'tit Ménager",
    price: '16.00 €',
    description: 'Tea tree & citron — terre de Sommières & cendre',
    ingredients: 'Base ménagère naturelle, terre de Sommières, cendre de bois, tea tree, citron.',
    usage: 'Savon ménager & détachant multi-surfaces.',
    category: 'Entretien'
  }
];

const FEATURED_SLUGS = ['relax', 'jardinier', 'pitchoune', 'routard-savon', 'shampoing-a-la-biere'];

const grid = document.getElementById('product-grid');
const featuredGrid = document.getElementById('featured-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('product-modal');
const productSelect = document.getElementById('product');
const orderForm = document.getElementById('order-form');
const orderFeedback = document.getElementById('order-feedback');
const nav = document.querySelector('.main-nav');
const navToggle = document.querySelector('.nav-toggle');
const yearSpan = document.getElementById('year');
const miniCart = document.querySelector('.mini-cart');
const miniItems = miniCart ? miniCart.querySelector('.mini-items') : null;
const miniSubtotalEl = miniCart ? miniCart.querySelector('.mini-subtotal') : null;
const cartToggleBtn = document.querySelector('[data-cart-toggle]');
const cartBadge = document.getElementById('cart-badge');

let toast;
let toastTimeout;

products.forEach(p => {
  p.slug = p.name.toLowerCase()
    .replace(/’/g, '')
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const numeric = parseFloat(p.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
  p.price_value = Number.isFinite(numeric) ? numeric : 0;
});

const CART_KEY = 'larbre_cart_v1';

const getCart = () => {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    console.error('Cart parse error', error);
    return [];
  }
};

const saveCart = cart => {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  renderMiniCart();
};

const findCartItem = (cart, slug) => cart.find(item => item.slug === slug);

const showToast = message => {
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2500);
};

const addToCart = (slug, qty = 1) => {
  const product = products.find(p => p.slug === slug);
  if (!product) return;
  const cart = getCart();
  const existing = findCartItem(cart, slug);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ slug, qty, price: product.price_value, name: product.name });
  }
  saveCart(cart);
  console.log('cart:add', { slug, qty });
  showToast(`${product.name} ajouté au panier`);
};

const updateQuantity = (slug, qty) => {
  const cart = getCart();
  const item = findCartItem(cart, slug);
  if (!item) return;
  item.qty = Number(qty);
  if (item.qty <= 0) {
    removeFromCart(slug);
    return;
  }
  saveCart(cart);
};

const removeFromCart = slug => {
  let cart = getCart();
  cart = cart.filter(i => i.slug !== slug);
  saveCart(cart);
  console.log('cart:remove', { slug });
};

const clearCart = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.removeItem(CART_KEY);
  }
  renderMiniCart();
};

const formatPrice = value => `${value.toFixed(2)} €`;

const goToProduct = slug => {
  window.location.href = `product.html?slug=${slug}`;
};

const renderProducts = (filter = 'all') => {
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  filtered.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="product-photo" aria-hidden="true">${product.name.charAt(0)}</div>
      <div>
        <div class="badge">${product.category}</div>
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
        <p>${product.description}</p>
        ${product.label ? `<p class="note">${product.label}</p>` : ''}
      </div>
      <div class="card-actions">
        <button class="btn outline view-product" type="button">Voir la fiche</button>
      </div>
    `;
    card.addEventListener('click', e => {
      if (e.target.closest('.view-product')) return;
      openModal(product);
    });
    card.addEventListener('keypress', e => {
      if (e.key === 'Enter') openModal(product);
    });
    card.querySelector('.view-product').addEventListener('click', () => goToProduct(product.slug));
    grid.appendChild(card);
  });
};

const renderFeatured = () => {
  if (!featuredGrid) return;
  const featuredProducts = products.filter(p => FEATURED_SLUGS.includes(p.slug)).slice(0, 6);
  featuredGrid.innerHTML = featuredProducts.map(product => `
    <article class="featured-card">
      <div class="badge">${product.category}</div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">${product.price}</p>
      <button class="btn primary" type="button" data-slug="${product.slug}">Voir le produit</button>
    </article>
  `).join('');
  featuredGrid.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => goToProduct(btn.dataset.slug));
  });
};

const populateSelect = () => {
  if (!productSelect) return;
  products.forEach(product => {
    const option = document.createElement('option');
    option.value = product.name;
    option.textContent = `${product.name} — ${product.price}`;
    productSelect.appendChild(option);
  });
};

const openModal = product => {
  if (!modal) {
    goToProduct(product.slug);
    return;
  }
  const modalTitle = modal.querySelector('.modal-title');
  const modalPrice = modal.querySelector('.modal-price');
  const modalDesc = modal.querySelector('.modal-desc');
  const modalIngredients = modal.querySelector('.modal-ingredients');
  const modalUsage = modal.querySelector('.modal-usage');
  const modalOrderBtn = modal.querySelector('.modal-order');
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalDesc.textContent = product.description;
  modalIngredients.innerHTML = `<strong>Ingrédients :</strong> ${product.ingredients}`;
  modalUsage.innerHTML = `<strong>Usage :</strong> ${product.usage}`;
  modalOrderBtn.textContent = 'Ajouter au panier';
  modalOrderBtn.onclick = () => addToCart(product.slug);
  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('open');
  modal.querySelector('.modal-close').focus();
};

const closeModal = () => {
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
  modal.classList.remove('open');
};

if (modal) {
  const modalClose = modal.querySelector('.modal-close');
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

const initFilters = () => {
  if (!filterButtons.length || !grid) return;
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProducts(btn.dataset.category);
    });
  });
};

const initOrderForm = () => {
  if (!orderForm || !orderFeedback) return;
  orderForm.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(orderForm);
    const summary = `Merci ${data.get('name')} ! Votre demande pour ${data.get('product')} (x${data.get('quantity')}) est bien enregistrée. Nous répondrons via ${data.get('email')} sous 24h.`;
    orderFeedback.textContent = summary;
    orderFeedback.style.color = 'var(--green-deep)';
    orderForm.reset();
  });
};

const renderMiniCart = () => {
  if (!miniCart) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) cartBadge.textContent = totalQty > 0 ? totalQty : '';
  if (miniItems) {
    miniItems.innerHTML = cart.length ? cart.map(item => `
      <div class="mini-line">
        <strong>${item.name}</strong>
        <span>${item.qty}× ${formatPrice(item.price)}</span>
      </div>
    `).join('') : '<p>Votre panier est vide</p>';
  }
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  if (miniSubtotalEl) {
    miniSubtotalEl.textContent = formatPrice(subtotal);
  }
};

const toggleMiniCart = force => {
  if (!miniCart) return;
  const isOpen = miniCart.classList.contains('open');
  const next = typeof force === 'boolean' ? force : !isOpen;
  miniCart.classList.toggle('open', next);
  if (cartToggleBtn) cartToggleBtn.setAttribute('aria-expanded', String(next));
  miniCart.setAttribute('aria-hidden', String(!next));
};

const attachMiniCartEvents = () => {
  if (!miniCart) return;
  const closeBtn = miniCart.querySelector('.mini-cart-close');
  closeBtn.addEventListener('click', () => toggleMiniCart(false));
  miniCart.addEventListener('click', e => {
    if (e.target === miniCart) toggleMiniCart(false);
  });
  if (cartToggleBtn) {
    cartToggleBtn.addEventListener('click', () => toggleMiniCart());
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && miniCart.classList.contains('open')) toggleMiniCart(false);
  });
};

const renderCartPage = () => {
  const container = document.getElementById('cart-lines');
  if (!container) return;
  const cart = getCart();
  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const totalEl = document.getElementById('cart-total');
  if (!cart.length) {
    container.innerHTML = '<p>Votre panier est vide.</p>';
    subtotalEl.textContent = '0.00 €';
    shippingEl.textContent = '0.00 €';
    totalEl.textContent = '0.00 €';
    return;
  }
  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.slug === item.slug);
    const lineTotal = (item.qty * item.price).toFixed(2);
    return `
      <div class="cart-line" data-slug="${item.slug}">
        <div class="cart-line-left">
          <div class="product-photo" aria-hidden="true">${product ? product.name.charAt(0) : '?'}</div>
          <div>
            <h4>${product ? product.name : item.name}</h4>
            <p>${product ? product.description : ''}</p>
          </div>
        </div>
        <div class="cart-line-right">
          <div class="qty-controls">
            <button type="button" class="qty-minus" aria-label="Diminuer">−</button>
            <input type="number" min="1" value="${item.qty}" class="qty-input" aria-label="Quantité" />
            <button type="button" class="qty-plus" aria-label="Augmenter">+</button>
          </div>
          <div class="line-price">${lineTotal} €</div>
          <button class="btn outline remove-line" type="button">Supprimer</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.closest('.cart-line').dataset.slug;
      const current = getCart().find(i => i.slug === slug);
      updateQuantity(slug, (current?.qty || 0) + 1);
      renderCartPage();
    });
  });

  container.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.closest('.cart-line').dataset.slug;
      const current = getCart().find(i => i.slug === slug);
      updateQuantity(slug, (current?.qty || 0) - 1);
      renderCartPage();
    });
  });

  container.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('change', () => {
      const slug = input.closest('.cart-line').dataset.slug;
      updateQuantity(slug, Number(input.value));
      renderCartPage();
    });
  });

  container.querySelectorAll('.remove-line').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.closest('.cart-line').dataset.slug;
      removeFromCart(slug);
      renderCartPage();
    });
  });

  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const shipping = subtotal >= 50 ? 0 : (cart.length ? 5 : 0);
  subtotalEl.textContent = formatPrice(subtotal);
  shippingEl.textContent = formatPrice(shipping);
  totalEl.textContent = formatPrice(subtotal + shipping);
};

const renderProductPage = () => {
  const page = document.querySelector('.product-page');
  if (!page) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const product = products.find(p => p.slug === slug) || products[0];
  page.querySelector('#product-title').textContent = product.name;
  page.querySelector('#product-price').textContent = product.price;
  page.querySelector('#product-description').textContent = product.description;
  page.querySelector('#product-ingredients').textContent = product.ingredients;
  page.querySelector('#product-usage').textContent = product.usage;
  page.querySelector('#product-category').textContent = product.category;
  page.querySelector('.product-photo').textContent = product.name.charAt(0);
  page.querySelector('#add-to-cart').addEventListener('click', () => addToCart(product.slug));
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = `${product.name} — ${product.description}`;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${product.name} | L'Arbre à Savon`;
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.content = product.description;
  document.title = `${product.name} — L'Arbre à Savon`;
};

const renderCheckout = () => {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  const list = document.getElementById('checkout-lines');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const totalEl = document.getElementById('checkout-total');
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  list.innerHTML = cart.length ? cart.map(item => {
    const product = products.find(p => p.slug === item.slug);
    return `<li>${item.qty} × ${product ? product.name : item.name}<span>${formatPrice(item.qty * item.price)}</span></li>`;
  }).join('') : '<li>Votre panier est vide.</li>';
  subtotalEl.textContent = formatPrice(subtotal);
  totalEl.textContent = formatPrice(subtotal);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!cart.length) {
      alert('Votre panier est vide.');
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.payment === 'stripe') {
      const response = await fetch('/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart, customer: data })
      });
      const result = await response.json();
      if (result.url) {
        window.location = result.url;
        return;
      }
      alert('Erreur de redirection Stripe. Vérifiez la fonction serveur.');
      return;
    }
    // Mode simulé
    console.log('email:send', {
      to: data.email,
      subject: 'Commande L’Arbre à Savon',
      cart,
      total: subtotal
    });
    clearCart();
    list.innerHTML = '<li>Votre panier est vide.</li>';
    subtotalEl.textContent = '0.00 €';
    totalEl.textContent = '0.00 €';
    const confirmation = document.getElementById('confirmation');
    if (confirmation) {
      confirmation.querySelector('h2').textContent = 'Merci pour votre commande !';
      confirmation.querySelector('p').textContent = `Nous revenons vers vous très vite, ${data.name || 'cher client'}.`;
      confirmation.classList.add('visible');
      form.classList.add('hidden');
    }
  });
};

const initNavigation = () => {
  if (!navToggle || !nav) return;
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
};

const initYear = () => {
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
};

renderProducts();
renderFeatured();
populateSelect();
initFilters();
initOrderForm();
renderMiniCart();
attachMiniCartEvents();
renderCartPage();
renderProductPage();
renderCheckout();
initNavigation();
initYear();
