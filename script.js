// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});

// Mobile menu placeholder (can be expanded later)
const mobileBtn = document.querySelector('.mobile-menu-btn');
mobileBtn.addEventListener('click', () => {
    alert('Menú móvil en desarrollo para la versión final.');
});

// Cart interaction mockup
const cartBtns = document.querySelectorAll('.fa-shopping-bag');
const cartCount = document.querySelector('.cart-count');
let itemsInCart = 0;

cartBtns.forEach(btn => {
    btn.parentElement.addEventListener('click', (e) => {
        e.preventDefault();
        itemsInCart++;
        cartCount.textContent = itemsInCart;
        
        // Simple animation feedback
        btn.style.color = 'var(--accent-color)';
        setTimeout(() => {
            btn.style.color = '';
        }, 500);
    });
});