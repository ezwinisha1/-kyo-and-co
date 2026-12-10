
// Kyo & Co. Demo Store
// Data is stored in browser Local Storage.
// This is a coursework demonstration, not a real payment system.

const money = value => 'RM' + Number(value || 0).toFixed(2);

// Helper untuk cipta gambar placeholder SVG comel jika tiada gambar
function makeCutePlaceholder(label, bg = '#f3e8ff', fg = '#7e22ce') {
  const safeText = String(label || '♡').slice(0, 14);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="20" fill="${bg}"/>
    <text x="60" y="54" text-anchor="middle" font-size="26">🎀</text>
    <text x="60" y="82" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-size="12" font-weight="700" fill="${fg}">${safeText}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const DEFAULT_PRODUCT_IMAGE = makeCutePlaceholder('Kyo & Co.');

// ===============================
// DEFAULT PRODUCTS
// ===============================

const defaultProducts = [
  {id:'P001',name:'Lavender Star Hair Clip',category:'Accessories',price:12.90,stock:35,image:makeCutePlaceholder('Hair Clip','#ede9fe','#6d28d9')},
  {id:'P002',name:'Kuromi Mini Notebook',category:'Stationery',price:9.50,stock:22,image:makeCutePlaceholder('Notebook','#fae8ff','#a21caf')},
  {id:'P003',name:'Pastel Heart Keychain',category:'Accessories',price:15.00,stock:18,image:makeCutePlaceholder('Keychain','#fce7f3','#be185d')},
  {id:'P004',name:'Cloud Nine Hand Cream',category:'Beauty',price:18.90,stock:0,image:makeCutePlaceholder('Hand Cream','#e0e7ff','#4338ca')},
  {id:'P005',name:'Purple Ribbon Tote Bag',category:'Fashion',price:25.00,stock:14,image:makeCutePlaceholder('Tote Bag','#f3e8ff','#7e22ce')},
  {id:'P006',name:'Cute Desk Mirror',category:'Home & Living',price:19.90,stock:9,image:makeCutePlaceholder('Desk Mirror','#ffe4e6','#be123c')}
];

// ===============================
// DEFAULT ORDERS
// ===============================

const defaultOrders = [
  {id:'O001',customer:'Aina',month:'Jan',date:'2026-01-12',total:45.00,status:'Completed'},
  {id:'O002',customer:'Sofia',month:'Feb',date:'2026-02-08',total:72.00,status:'Pending'},
  {id:'O003',customer:'Mira',month:'Feb',date:'2026-02-19',total:36.00,status:'Cancelled'},
  {id:'O004',customer:'Lily',month:'Mar',date:'2026-03-03',total:89.00,status:'Completed'},
  {id:'O005',customer:'Hana',month:'Mar',date:'2026-03-18',total:65.00,status:'Completed'},
  {id:'O006',customer:'Nadia',month:'Apr',date:'2026-04-10',total:54.90,status:'Completed'},
  {id:'O007',customer:'Amira',month:'May',date:'2026-05-22',total:28.50,status:'Pending'}
];

// ===============================
// LOCAL STORAGE
// ===============================

function getData(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let products = getData('kyoco_products', defaultProducts);
let orders = getData('kyoco_orders', defaultOrders);

if (!localStorage.getItem('kyoco_products')) {
  saveData('kyoco_products', products);
}

if (!localStorage.getItem('kyoco_orders')) {
  saveData('kyoco_orders', orders);
}

// ===============================
// LOGIN
// ===============================

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === '12345') {
      sessionStorage.setItem('kyoco_logged_in', 'yes');
      location.href = 'dashboard.html';
    } else {
      document.getElementById('error').textContent =
        'Oops! Username or password is incorrect. Try again ♡';
    }
  });
}

// ===============================
// ORDER STATUS BADGE
// ===============================

function statusBadge(status) {
  const cls =
    status === 'Completed' ? 'badge-soft' :
    status === 'Pending' ? 'badge-pink' :
    'badge-grey';

  return `<span class="${cls}">${status}</span>`;
}

// ===============================
// DASHBOARD
// ===============================

function renderDashboard() {
  const totalProducts = document.getElementById('totalProducts');

  if (!totalProducts) return;

  document.getElementById('totalProducts').textContent = products.length;
  document.getElementById('totalOrders').textContent = orders.length;

  const revenue = orders
    .filter(order => order.status === 'Completed')
    .reduce((sum, order) => sum + Number(order.total), 0);

  document.getElementById('totalRevenue').textContent = money(revenue);

  // Recent orders table
  const recent = document.getElementById('recentOrders');

  recent.innerHTML = orders
    .slice()
    .reverse()
    .slice(0, 5)
    .map(order => `
      <tr>
        <td><strong>${order.id}</strong></td>
        <td>${order.customer}</td>
        <td>${order.month}</td>
        <td>${money(order.total)}</td>
        <td>${statusBadge(order.status)}</td>
      </tr>
    `).join('') ||
    '<tr><td colspan="5" class="empty-state">No orders yet ♡</td></tr>';

  // ===============================
  // MONTHLY SALES CHART
  // January to October 2026
  // Sample sales figures for demonstration
  // ===============================

  const monthlyLabels = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October'
  ];

  const monthlySales = [
    450,
    750,
    1100,
    1450,
    1900,
    2350,
    2850,
    3400,
    3900,
    4600
  ];

  const canvas = document.getElementById('salesChart');

  if (canvas && typeof Chart !== 'undefined') {

    if (window.kyocoChart) {
      window.kyocoChart.destroy();
    }

    window.kyocoChart = new Chart(canvas, {
      type: 'line',

      data: {
        labels: monthlyLabels,

        datasets: [{
          label: 'Monthly Sales (RM)',
          data: monthlySales,

          borderColor: '#8062bd',
          backgroundColor: 'rgba(185, 161, 232, 0.20)',

          borderWidth: 4,
          pointBackgroundColor: '#8062bd',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 8,

          tension: 0.4,
          fill: true
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        animation: {
          duration: 2000,
          easing: 'easeOutQuart'
        },

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            backgroundColor: '#8062bd',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',

            callbacks: {
              label: function(context) {
                return ' Sales: RM' +
                  context.parsed.y.toLocaleString('en-MY');
              }
            }
          }
        },

        scales: {
          x: {
            grid: {
              display: false
            },

            ticks: {
              color: '#93889f',
              maxRotation: 45,
              minRotation: 0
            }
          },

          y: {
            beginAtZero: true,

            grid: {
              color: '#f0ebf6'
            },

            ticks: {
              color: '#93889f',

              callback: function(value) {
                return 'RM' + value.toLocaleString('en-MY');
              }
            }
          }
        }
      }
    });
  }
}

// ===============================
// PRODUCTS
// ===============================

function setProductImagePreview(src) {
  const preview = document.getElementById('imagePreview');
  if (!preview) return;

  if (src && src.trim()) {
    preview.src = src.trim();
    preview.style.display = 'block';
  } else {
    preview.src = '';
    preview.style.display = 'none';
  }
}

function renderProducts(filter = '') {
  const body = document.getElementById('productRows');

  if (!body) return;

  const q = filter.toLowerCase();

  const rows = products.filter(product =>
    [product.id, product.name, product.category]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );

  document.getElementById('productCount').textContent =
    `${rows.length} product${rows.length === 1 ? '' : 's'}`;

  body.innerHTML = rows.map(product => {
    const imgSrc = product.image && product.image.trim()
      ? product.image.trim()
      : DEFAULT_PRODUCT_IMAGE;

    return `
      <tr>
        <td><strong>${product.id}</strong></td>
        <td>
          <img
            src="${imgSrc}"
            alt="${product.name}"
            class="product-thumb"
            onerror="this.onerror=null;this.src='${DEFAULT_PRODUCT_IMAGE}';"
          >
        </td>
        <td><span class="me-2">🎀</span>${product.name}</td>
        <td>${product.category}</td>
        <td>${money(product.price)}</td>
        <td>${product.stock}</td>

        <td>
          ${product.stock > 0
            ? '<span class="badge-soft">In stock</span>'
            : '<span class="badge-grey">Out of stock</span>'}
        </td>

        <td>
          <button class="action-btn me-1"
            onclick="editProduct('${product.id}')">Edit</button>

          <button class="action-btn delete"
            onclick="deleteProduct('${product.id}')">Delete</button>
        </td>
      </tr>
    `;
  }).join('') ||
  '<tr><td colspan="8" class="empty-state">🛍️ No products found.</td></tr>';
}

// Product search
const productSearch = document.getElementById('productSearch');

if (productSearch) {
  productSearch.addEventListener('input', function() {
    renderProducts(productSearch.value);
  });
}

// Add and edit product form
const productForm = document.getElementById('productForm');

if (productForm) {
  productForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const id = document.getElementById('productId').value;
    const imageVal = document.getElementById('productImage')?.value.trim() || '';

    const item = {
      id: id || 'P' + String(Date.now()).slice(-5),
      name: document.getElementById('productName').value.trim(),
      category: document.getElementById('productCategory').value,
      price: Number(document.getElementById('productPrice').value),
      stock: Number(document.getElementById('productStock').value),
      image: imageVal || DEFAULT_PRODUCT_IMAGE
    };

    if (id) {
      products = products.map(product =>
        product.id === id ? item : product
      );
    } else {
      products.push(item);
    }

    saveData('kyoco_products', products);

    renderProducts(productSearch?.value || '');

    const modalEl = document.getElementById('productModal');

    if (window.bootstrap) {
      bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    }

    productForm.reset();
    document.getElementById('productId').value = '';
    setProductImagePreview('');
  });
}

// Edit product
function editProduct(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  document.getElementById('productModalTitle').textContent =
    'Edit product ♡';

  document.getElementById('productId').value = product.id;
  document.getElementById('productName').value = product.name;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productStock').value = product.stock;

  const imgInput = document.getElementById('productImage');
  const fileInput = document.getElementById('productImageFile');
  if (fileInput) fileInput.value = '';

  const currentImg = product.image || '';
  if (imgInput) imgInput.value = currentImg;
  setProductImagePreview(currentImg);

  bootstrap.Modal
    .getOrCreateInstance(document.getElementById('productModal'))
    .show();
}

// Delete product
function deleteProduct(id) {
  if (!confirm('Delete this product from your inventory?')) return;

  products = products.filter(product => product.id !== id);

  saveData('kyoco_products', products);

  renderProducts(productSearch?.value || '');
}

// Add product button
const addProductBtn = document.getElementById('addProductBtn');

if (addProductBtn) {
  addProductBtn.addEventListener('click', function() {
    productForm.reset();

    document.getElementById('productId').value = '';
    setProductImagePreview('');

    document.getElementById('productModalTitle').textContent =
      'Add a lovely product ♡';
  });
}

// ===============================
// ORDERS
// ===============================

function renderOrders() {
  const body = document.getElementById('orderRows');

  if (!body) return;

  const q = (
    document.getElementById('orderSearch')?.value || ''
  ).toLowerCase();

  const status =
    document.getElementById('statusFilter')?.value || '';

  const rows = orders.filter(order =>
    [order.id, order.customer, order.month, order.status]
      .join(' ')
      .toLowerCase()
      .includes(q) &&
    (!status || order.status === status)
  );

  body.innerHTML = rows.map(order => `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>${order.customer}</td>
      <td>${order.month}</td>
      <td>${money(order.total)}</td>
      <td>${statusBadge(order.status)}</td>

      <td>
        <select
          class="form-select form-select-sm"
          style="min-width:130px"
          aria-label="Update status for ${order.id}"
          onchange="updateOrderStatus('${order.id}', this.value)">

          <option ${order.status === 'Completed' ? 'selected' : ''}>
            Completed
          </option>

          <option ${order.status === 'Pending' ? 'selected' : ''}>
            Pending
          </option>

          <option ${order.status === 'Cancelled' ? 'selected' : ''}>
            Cancelled
          </option>

        </select>
      </td>
    </tr>
  `).join('') ||
  '<tr><td colspan="6" class="empty-state">💌 No matching orders found.</td></tr>';
}

// Update order status
function updateOrderStatus(id, status) {
  orders = orders.map(order =>
    order.id === id ? {...order, status} : order
  );

  saveData('kyoco_orders', orders);

  renderOrders();
}

// Order search and filter
['orderSearch', 'statusFilter'].forEach(id => {
  const element = document.getElementById(id);

  if (element) {
    element.addEventListener(
      id === 'orderSearch' ? 'input' : 'change',
      renderOrders
    );
  }
});

// ===============================
// START WEBSITE FUNCTIONS
// ===============================

renderDashboard();
renderProducts();
renderOrders();


