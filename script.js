let cart = JSON.parse(localStorage.getItem('cart')) || [];


const cartIcon = document.getElementById('cart-icon') || document.querySelector('.fa-shopping-cart');
let cartCounter = document.getElementById('cart-counter');

if (!cartCounter) {
    cartCounter = document.createElement('span');
    cartCounter.id = 'cart-counter';
    cartIcon.parentElement.appendChild(cartCounter);
}

updateCartCounter();


cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'cart.html';
});


const cartButtons = document.querySelectorAll('.cart-btn');
cartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productBox = btn.closest('.box');
        const productName = productBox.querySelector('h3').innerText;
        const productPrice = parseFloat(productBox.querySelector('.price').innerText.replace('$', ''));

        cart.push({ name: productName, price: productPrice });

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCounter();
    });
});

function updateCartCounter() {
    cartCounter.textContent = cart.length;
}


if (document.getElementById('cart-items-container')) {
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotal = document.getElementById('cart-total');

    function renderCart() {
        cartContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty!</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price;
                const div = document.createElement('div');
                div.classList.add('cart-item');
                div.innerHTML = `
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                    <button class="remove-btn" data-index="${index}">Remove</button>
                `;
                cartContainer.appendChild(div);
            });

            const removeButtons = document.querySelectorAll('.remove-btn');
            removeButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = e.target.getAttribute('data-index');
                    cart.splice(index, 1);
                    localStorage.setItem('cart', JSON.stringify(cart));
                    renderCart();
                    updateCartCounter();
                });
            });
        }

        cartTotal.innerText = total.toFixed(2);
    }

    renderCart();

}

const userIcon = document.querySelector('.fa-user');
const authPopup = document.getElementById('auth-popup');
const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');


userIcon.addEventListener('click', (e) => {
    e.preventDefault();
    authPopup.style.display = (authPopup.style.display === "block") ? "none" : "block";
});


loginTab.addEventListener('click', () => {
    loginForm.style.display = "flex";
    signupForm.style.display = "none";
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
});


signupTab.addEventListener('click', () => {
    signupForm.style.display = "flex";
    loginForm.style.display = "none";
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
});


document.addEventListener('click', (e) => {
    if (!authPopup.contains(e.target) && !userIcon.contains(e.target)) {
        authPopup.style.display = "none";
    }
});



const wishlistIcon = document.querySelector('.fa-heart');

wishlistIcon.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = "wishlist.html";
});






