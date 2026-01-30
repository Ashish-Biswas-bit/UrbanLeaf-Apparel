// Handle account settings form submission
const settingsForm = document.querySelector('form');
if (settingsForm) {
    settingsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Account settings saved!');
    });
}

// Edit profile button handler
function editProfile() {
    alert('Edit profile functionality coming soon!');
}

// Simple cart array to store added products
let cart = [];

function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    showCartToast();
}

function showCartToast() {
    const toastEl = document.getElementById('cartToast');
    if (toastEl) {
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
    }
}
