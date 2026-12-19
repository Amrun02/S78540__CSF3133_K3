const cart = [];

const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const toastEl = document.getElementById('cartToast');
const toastBodyEl = document.getElementById('cartToastBody');
const toast = new bootstrap.Toast(toastEl);

function updateCartUI() {
  cartCountEl.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
    cartTotalEl.textContent = 'RM 0.00';
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = '';

  cart.forEach(function (item) {
    total += item.price;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = '<span>' + item.name + '</span><strong>RM ' + item.price.toFixed(2) + '</strong>';
    cartItemsEl.appendChild(li);
  });

  cartTotalEl.textContent = 'RM ' + total.toFixed(2);
}

document.querySelectorAll('.add-to-cart').forEach(function (button) {
  button.addEventListener('click', function () {
    const name = button.getAttribute('data-name');
    const price = parseFloat(button.getAttribute('data-price'));

    cart.push({ name: name, price: price });
    updateCartUI();

    toastBodyEl.textContent = name + ' added to your cart.';
    toast.show();
  });
});

document.getElementById('clearCartBtn').addEventListener('click', function () {
  cart.length = 0;
  updateCartUI();
});