/* ============================================
   CampusKart - Shared JavaScript
   - Active nav highlight
   - Form validation
   - Mock product data + grid render
   - Filters / search
   - Image preview
   ============================================ */

/* ---------- Highlight active nav link ---------- */
function highlightActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const target = href.split('/').pop();
    if (target === path) {
      link.classList.add('active');
    }
  });
}

/* ---------- Generic Bootstrap form validation ---------- */
function attachValidation(formId, onSuccess) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    if (typeof onSuccess === 'function') {
      onSuccess(new FormData(form), form);
    }
  });
}

/* ---------- Toast helper ---------- */
function showToast(message, variant = 'success') {
  const containerId = 'ck-toast-container';
  let container = document.getElementById(containerId);
  if (!container) {
    container = document.createElement('div');
    container.id = containerId;
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '1080';
    document.body.appendChild(container);
  }

  const id = 't' + Date.now();
  const bg = variant === 'success' ? 'bg-success' : variant === 'danger' ? 'bg-danger' : 'bg-dark';
  container.insertAdjacentHTML(
    'beforeend',
    `<div id="${id}" class="toast text-white ${bg} border-0" role="alert" aria-live="assertive" aria-atomic="true">
       <div class="d-flex">
         <div class="toast-body">${message}</div>
         <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
       </div>
     </div>`,
  );
  const toastEl = document.getElementById(id);
  // eslint-disable-next-line no-undef
  const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
  toast.show();
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}

/* ---------- Mock product data ---------- */
const PRODUCTS = [
  {
    id: 1,
    title: 'Engineering Drawing Set (Complete)',
    category: 'Books & Stationery',
    price: 450,
    type: 'sell',
    location: 'Engineering Block',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=70',
    seller: 'Aarav S.',
    description: 'Used for one semester. Full set with compass, set squares, and protractor.',
  },
  {
    id: 2,
    title: 'MacBook Air M1 (2020) — Excellent Condition',
    category: 'Electronics',
    price: 38000,
    type: 'sell',
    location: 'North Hostel',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=70',
    seller: 'Riya M.',
    description: '8GB RAM, 256GB SSD. Battery cycles under 200. Comes with original charger.',
  },
  {
    id: 3,
    title: 'Cycle — Hero Sprint Pro 26T',
    category: 'Sports & Outdoors',
    price: 80,
    type: 'rent',
    rentUnit: 'day',
    location: 'Main Gate',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=70',
    seller: 'Karan P.',
    description: 'Recently serviced. Perfect for weekend rides around campus.',
  },
  {
    id: 4,
    title: 'Casio Scientific Calculator FX-991ES',
    category: 'Electronics',
    price: 600,
    type: 'sell',
    location: 'Library',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?auto=format&fit=crop&w=800&q=70',
    seller: 'Megha T.',
    description: 'Genuine Casio. Used for half a year. All buttons work perfectly.',
  },
  {
    id: 5,
    title: 'Study Lamp with Adjustable Arm',
    category: 'Home & Living',
    price: 320,
    type: 'sell',
    location: 'South Hostel',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=70',
    seller: 'Dev S.',
    description: 'LED desk lamp with three brightness modes. Saves your eyes during long nights.',
  },
  {
    id: 6,
    title: 'DSLR Camera — Canon 200D Kit',
    category: 'Electronics',
    price: 250,
    type: 'rent',
    rentUnit: 'day',
    location: 'Photography Club',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=70',
    seller: 'Priya N.',
    description: '18-55mm lens included. Great for events, projects, and starter photography.',
  },
  {
    id: 7,
    title: 'Mini Fridge — 45L Compact',
    category: 'Home & Living',
    price: 4200,
    type: 'sell',
    location: 'East Hostel',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=70',
    seller: 'Aisha R.',
    description: 'Perfect for hostel rooms. Cools quickly. Cleaned and ready to use.',
  },
  {
    id: 8,
    title: 'Acoustic Guitar — Yamaha F310',
    category: 'Music',
    price: 5500,
    type: 'sell',
    location: 'Cultural Center',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=70',
    seller: 'Rohan K.',
    description: 'Comes with bag and extra strings. Great beginner-to-intermediate guitar.',
  },
  {
    id: 9,
    title: 'Operating Systems — Galvin (10th Ed.)',
    category: 'Books & Stationery',
    price: 320,
    type: 'sell',
    location: 'Library',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=70',
    seller: 'Sneha V.',
    description: 'Lightly used. No torn pages. Notes only on first chapter.',
  },
  {
    id: 10,
    title: 'Office Chair — Ergonomic Mesh',
    category: 'Home & Living',
    price: 100,
    type: 'rent',
    rentUnit: 'week',
    location: 'West Hostel',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=70',
    seller: 'Ishan M.',
    description: 'Comfortable mesh back. Ideal for exam season marathons.',
  },
  {
    id: 11,
    title: 'Wireless Headphones — Sony WH-CH520',
    category: 'Electronics',
    price: 2800,
    type: 'sell',
    location: 'North Hostel',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=70',
    seller: 'Tanvi L.',
    description: '50hr battery. Comfortable for long study sessions and commutes.',
  },
  {
    id: 12,
    title: 'Lab Coat — Size M',
    category: 'Apparel',
    price: 250,
    type: 'sell',
    location: 'Science Block',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=800&q=70',
    seller: 'Neel J.',
    description: 'Cleaned and pressed. Used for two semesters in chem lab.',
  },
];

/* ---------- Render product cards ---------- */
function productCardHTML(p) {
  const badge = p.type === 'rent'
    ? `<span class="product-badge rent">For Rent</span>`
    : `<span class="product-badge">For Sale</span>`;

  const price = p.type === 'rent'
    ? `₹${p.price.toLocaleString('en-IN')} <span class="price-unit">/ ${p.rentUnit}</span>`
    : `₹${p.price.toLocaleString('en-IN')}`;

  return `
    <div class="col-sm-6 col-lg-4 col-xl-3 fade-up">
      <a href="product-details.html?id=${p.id}" class="text-decoration-none text-reset h-100 d-block">
        <div class="product-card">
          <div class="product-image">
            ${badge}
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
          </div>
          <div class="product-body">
            <h6>${p.title}</h6>
            <div class="product-meta">
              <i class="bi bi-geo-alt"></i> ${p.location}
              <span class="ms-auto"><i class="bi bi-star-fill text-warning"></i> ${p.rating}</span>
            </div>
            <div class="product-price">${price}</div>
          </div>
        </div>
      </a>
    </div>`;
}

function renderProducts(target, list) {
  const grid = document.getElementById(target);
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="display-1 text-muted-2"><i class="bi bi-search"></i></div>
        <h5 class="mt-3">No items match your filters</h5>
        <p class="text-muted-2">Try clearing filters or searching for something else.</p>
      </div>`;
    return;
  }
  grid.innerHTML = list.map(productCardHTML).join('');
}

/* ---------- Products page: filters + search ---------- */
function initProductsPage() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const state = {
    q: '',
    category: 'all',
    type: 'all',
    maxPrice: 50000,
    sort: 'recent',
  };

  function apply() {
    let list = PRODUCTS.slice();

    if (state.q) {
      const q = state.q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q),
      );
    }

    if (state.category !== 'all') {
      list = list.filter((p) => p.category === state.category);
    }

    if (state.type !== 'all') {
      list = list.filter((p) => p.type === state.type);
    }

    list = list.filter((p) => p.price <= state.maxPrice);

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    document.getElementById('products-count').textContent =
      `${list.length} ${list.length === 1 ? 'item' : 'items'} found`;
    renderProducts('products-grid', list);
  }

  document.getElementById('search-input')?.addEventListener('input', (e) => {
    state.q = e.target.value;
    apply();
  });

  document.querySelectorAll('input[name="type-filter"]').forEach((el) => {
    el.addEventListener('change', (e) => {
      state.type = e.target.value;
      apply();
    });
  });

  document.getElementById('category-filter')?.addEventListener('change', (e) => {
    state.category = e.target.value;
    apply();
  });

  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-label');
  if (priceRange && priceLabel) {
    priceRange.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      priceLabel.textContent = `Up to ₹${state.maxPrice.toLocaleString('en-IN')}`;
      apply();
    });
  }

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    apply();
  });

  document.getElementById('clear-filters')?.addEventListener('click', () => {
    state.q = '';
    state.category = 'all';
    state.type = 'all';
    state.maxPrice = 50000;
    state.sort = 'recent';
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = 'all';
    document.querySelector('input[name="type-filter"][value="all"]').checked = true;
    if (priceRange) {
      priceRange.value = 50000;
      priceLabel.textContent = `Up to ₹50,000`;
    }
    document.getElementById('sort-select').value = 'recent';
    apply();
  });

  apply();
}

/* ---------- Home page: featured products ---------- */
function initHomePage() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  renderProducts('featured-grid', PRODUCTS.slice(0, 4));
}

/* ---------- Product details page ---------- */
function initProductDetailsPage() {
  const root = document.getElementById('product-detail-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id')) || 1;
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  document.getElementById('pd-title').textContent = product.title;
  document.getElementById('pd-category').textContent = product.category;
  document.getElementById('pd-location').textContent = product.location;
  document.getElementById('pd-rating').textContent = product.rating;
  document.getElementById('pd-description').textContent = product.description;
  document.getElementById('pd-seller').textContent = product.seller;
  document.getElementById('pd-seller-initial').textContent = product.seller
    .split(' ')
    .map((s) => s[0])
    .join('');

  const priceEl = document.getElementById('pd-price');
  if (product.type === 'rent') {
    priceEl.innerHTML = `₹${product.price.toLocaleString('en-IN')} <span class="text-muted-2 fs-6">/ ${product.rentUnit}</span>`;
    document.getElementById('pd-type-badge').textContent = 'For Rent';
    document.getElementById('pd-type-badge').className = 'product-badge rent position-static';
  } else {
    priceEl.textContent = `₹${product.price.toLocaleString('en-IN')}`;
  }

  document.getElementById('pd-main-image').src = product.image;
  document.querySelectorAll('.pd-thumb img').forEach((img) => {
    img.src = product.image;
  });

  document.querySelectorAll('.pd-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.pd-thumb').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  document.getElementById('pd-contact-btn')?.addEventListener('click', () => {
    // eslint-disable-next-line no-undef
    new bootstrap.Modal(document.getElementById('contactSellerModal')).show();
  });

  attachValidation('contact-seller-form', () => {
    // eslint-disable-next-line no-undef
    bootstrap.Modal.getInstance(document.getElementById('contactSellerModal'))?.hide();
    showToast('Message sent to seller. They will reach out soon.');
  });

  // Render related products
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 4);
  if (related.length === 0) {
    renderProducts('related-grid', PRODUCTS.slice(0, 4).filter((p) => p.id !== product.id));
  } else {
    renderProducts('related-grid', related);
  }
}

/* ---------- Add product page ---------- */
function initAddProductPage() {
  const form = document.getElementById('add-product-form');
  if (!form) return;

  // Image preview
  const fileInput = document.getElementById('product-image');
  const previewWrap = document.getElementById('image-preview-wrap');
  const previewImg = document.getElementById('image-preview');
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        previewImg.src = ev.target.result;
        previewWrap.classList.remove('d-none');
      };
      reader.readAsDataURL(file);
    }
  });

  // Toggle rent unit visibility
  const listingTypeRadios = document.querySelectorAll('input[name="listing-type"]');
  const rentFields = document.getElementById('rent-fields');
  listingTypeRadios.forEach((r) =>
    r.addEventListener('change', (e) => {
      if (e.target.value === 'rent') rentFields.classList.remove('d-none');
      else rentFields.classList.add('d-none');
    }),
  );

  attachValidation('add-product-form', (data, formEl) => {
    showToast('Listing published! Redirecting to dashboard...');
    formEl.reset();
    formEl.classList.remove('was-validated');
    previewWrap?.classList.add('d-none');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1200);
  });
}

/* ---------- Auth pages ---------- */
function initAuthPages() {
  attachValidation('login-form', () => {
    showToast('Welcome back! Redirecting...');
    setTimeout(() => (window.location.href = 'dashboard.html'), 800);
  });

  attachValidation('register-form', (data, form) => {
    const password = form.querySelector('#password').value;
    const confirm = form.querySelector('#confirm-password').value;
    if (password !== confirm) {
      form.querySelector('#confirm-password').setCustomValidity('Passwords do not match');
      form.querySelector('#confirm-password').reportValidity();
      return;
    }
    const email = form.querySelector('#email').value;
    if (!email.endsWith('.edu') && !email.includes('.ac.')) {
      form.querySelector('#email').setCustomValidity('Use your university email (.edu or .ac.in)');
      form.querySelector('#email').reportValidity();
      return;
    }
    showToast('Account created! Check your inbox to verify your email.');
    setTimeout(() => (window.location.href = 'login.html'), 1200);
  });

  // Reset custom validity on input
  document.getElementById('confirm-password')?.addEventListener('input', (e) => {
    e.target.setCustomValidity('');
  });
  document.getElementById('email')?.addEventListener('input', (e) => {
    e.target.setCustomValidity('');
  });
}

/* ---------- Emergency request page ---------- */
const EMERGENCY_REQUESTS = [
  {
    item: 'Laptop charger (Type-C, 65W)',
    name: 'Anaya G.',
    timeAgo: '5 min ago',
    location: 'Library Floor 2',
    urgency: 'high',
    note: 'Mid exam, my laptop is at 4%. Please help!',
  },
  {
    item: 'HDMI cable (3m)',
    name: 'Vivaan R.',
    timeAgo: '22 min ago',
    location: 'Auditorium A',
    urgency: 'medium',
    note: 'Need it for a club presentation in 30 mins.',
  },
  {
    item: 'Umbrella',
    name: 'Sara P.',
    timeAgo: '1 hr ago',
    location: 'East Gate',
    urgency: 'low',
    note: 'Caught in the rain, anyone heading toward Block C?',
  },
  {
    item: 'Basic calculator',
    name: 'Ananya K.',
    timeAgo: '2 hr ago',
    location: 'Science Block',
    urgency: 'medium',
    note: 'Forgot mine for the chem quiz today, 1 hour return.',
  },
];

function initEmergencyPage() {
  const list = document.getElementById('requests-list');
  if (!list) return;

  list.innerHTML = EMERGENCY_REQUESTS.map(
    (r) => `
      <div class="col-md-6 fade-up">
        <div class="request-card h-100">
          <span class="urgency urgency-${r.urgency}">${r.urgency} urgency</span>
          <h5 class="mb-1">${r.item}</h5>
          <p class="text-muted-2 mb-3">${r.note}</p>
          <div class="d-flex justify-content-between align-items-center small text-muted-2 mb-3">
            <span><i class="bi bi-person-circle me-1"></i> ${r.name}</span>
            <span><i class="bi bi-geo-alt me-1"></i> ${r.location}</span>
            <span><i class="bi bi-clock me-1"></i> ${r.timeAgo}</span>
          </div>
          <button class="btn btn-primary w-100 btn-help" data-item="${r.item}" data-name="${r.name}">
            <i class="bi bi-hand-thumbs-up me-2"></i> I can help
          </button>
        </div>
      </div>`,
  ).join('');

  list.querySelectorAll('.btn-help').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      showToast(`Awesome! ${name} has been notified you can help.`);
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-check2 me-2"></i> Help offered';
      btn.classList.replace('btn-primary', 'btn-outline-primary');
    });
  });

  attachValidation('emergency-form', (data, form) => {
    showToast('Emergency request posted! Nearby students will be notified.');
    form.reset();
    form.classList.remove('was-validated');
  });
}

/* ---------- Contact page ---------- */
function initContactPage() {
  attachValidation('contact-form', (data, form) => {
    showToast('Thanks for reaching out! We will reply within 24 hours.');
    form.reset();
    form.classList.remove('was-validated');
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  initHomePage();
  initProductsPage();
  initProductDetailsPage();
  initAddProductPage();
  initAuthPages();
  initEmergencyPage();
  initContactPage();
});
