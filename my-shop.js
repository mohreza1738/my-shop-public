console.log("فایل جاوااسکریپت متصل شد");
const cartCount = document.querySelector('#cart-count');
const cartItemsElement = document.querySelector('#cart-items');
const addToCartButtons = document.querySelectorAll('.product-card button');
const cartTotalPrice = document.querySelector('#cart-total-price');
const cartStatusElement = document.querySelector('.cart-status');
const cartDetails = document.querySelector('.cart-details');
const cartSummaryTotal = document.querySelector('#cart-summary-total');
const langFaButton = document.querySelector('#lang-fa');

const langEnButton = document.querySelector('#lang-en');
const translations = {

    fa: {
        siteTitle: 'فروشگاه من',
        home: 'خانه',
        products: 'محصولات',
        about: 'درباره ما',
        contact: 'تماس با ما',
        electricBrush: 'مسواک برقی',
        replacementHeads: 'سری یدک مسواک',
        bluetoothHeadphones: 'هندزفری بلوتوث',
        addToCart: 'افزودن به سبد خرید',
        welcomeTitle: 'به فروشگاه ما خوش آمدید',
        heroDescription: 'جدیدترین محصولات را با بهترین قیمت تهیه کنید.',
        viewProducts: 'مشاهده محصولات',
        productsTitle: 'محصولات فروشگاه',
        electricBrushDescription: 'مسواک برقی با قابلیت تنظیم سرعت',
        replacementDescription: 'بسته دو عددی سری جایگزین',
        headphonesDescription: 'هندزفری بی‌سیم با کیفیت صدای بالا',
        currency: 'تومان',
        selectedQuantity: 'تعداد انتخاب‌شده:',
        productSubtotal: 'جمع این محصول:',
        electricBrushPrice: '۲٬۵۰۰٬۰۰۰ تومان',
replacementHeadsPrice: '۴۵۰٬۰۰۰ تومان',
headphonesPrice: '۱٬۸۰۰٬۰۰۰ تومان',
         cartLabel: 'سبد خرید:',
headerTotalLabel: 'مبلغ کل:',
      cartTitle: 'جزئیات سبد خرید',
emptyCart: 'هنوز محصولی انتخاب نشده است.',
cartTotalLabel: 'جمع کل سبد خرید:',
unitPrice: 'قیمت واحد:',
quantityLabel: 'تعداد:',
itemSubtotal: 'جمع:',
removeLabel: 'حذف',
footerRights: 'تمام حقوق این فروشگاه محفوظ است.',
        footerContact: 'تماس با ما:'
    },

    en: {
        siteTitle: 'My Store',
        home: 'Home',
        products: 'Products',
        about: 'About Us',
        contact: 'Contact Us',
        electricBrush: 'Electric Toothbrush',
        replacementHeads: 'Replacement Brush Heads',
        bluetoothHeadphones: 'Bluetooth Headphones',
        addToCart: 'Add to Cart',
        welcomeTitle: 'Welcome to Our Store',
        heroDescription: 'Get the latest products at the best prices.',
        viewProducts: 'View Products',
        productsTitle: 'Our Products',
        electricBrushDescription: 'Electric toothbrush with adjustable speed settings',
        replacementDescription: 'Pack of two replacement brush heads',
        headphonesDescription: 'Wireless headphones with high-quality sound',
        currency: 'Toman',
        selectedQuantity: 'Selected quantity:',
        productSubtotal: 'Product subtotal:',
        electricBrushPrice: '2,500,000 Toman',
replacementHeadsPrice: '450,000 Toman',
headphonesPrice: '1,800,000 Toman',
       cartLabel: 'Cart:',
headerTotalLabel: 'Total:',
    cartTitle: 'Shopping Cart',
emptyCart: 'Your cart is empty.',
cartTotalLabel: 'Cart total:',
unitPrice: 'Unit price:',
quantityLabel: 'Quantity:',
itemSubtotal: 'Subtotal:',
removeLabel: 'Remove',
footerRights: 'All rights reserved.',
        footerContact: 'Contact us:'
    }

};
function changeLanguage(language) {

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === 'fa' ? 'rtl' : 'ltr';
    localStorage.setItem('preferredLanguage', language);

    document.querySelectorAll('[data-i18n]').forEach(function(element) {

        const key = element.dataset.i18n;

        element.textContent = translations[language][key];

    });

    cartCount.textContent = formatNumber(cartTotal);

    cartTotalPrice.textContent = formatNumber(totalPrice);

    cartSummaryTotal.textContent = formatNumber(totalPrice);

}
function updateCartItemText(nameElement, productCard, productPrice, productQuantity) {

    const language = document.documentElement.lang;

    const t = translations[language];

    const locale = language === 'en' ? 'en-US' : 'fa-IR';

    const productName = productCard.querySelector('h3').textContent;

    nameElement.textContent =
        `${productName} | ${t.unitPrice} ${productPrice.toLocaleString(locale)} ${t.currency} | ${t.quantityLabel} ${productQuantity.toLocaleString(locale)} | ${t.itemSubtotal} ${(productPrice * productQuantity).toLocaleString(locale)} ${t.currency}`;

}
  function formatNumber(value) {

    const locale = document.documentElement.lang === 'en'
        ? 'en-US'
        : 'fa-IR';

    return Number(value).toLocaleString(locale);

}
langEnButton.addEventListener('click', function() {

    changeLanguage('en');

});


langFaButton.addEventListener('click', function() {

    changeLanguage('fa');

});
cartDetails.style.display = 'none';

cartStatusElement.addEventListener('click', function() {

    if (cartDetails.style.display === 'none') {

        cartDetails.style.display = 'block';

    } else {

        cartDetails.style.display = 'none';

    }

});
console.log(addToCartButtons.length);
let cartTotal = 0;
let totalPrice = 0;
let cartStarted = false;
addToCartButtons.forEach(function(button) {

    const productCard = button.closest('.product-card');
    const productName = productCard.querySelector('h3').textContent;
    const quantityCount = productCard.querySelector('.quantity-count');
const productTotal = productCard.querySelector('.product-total');

    const productPrice = Number(productCard.dataset.price);

    let productQuantity = 0;
    let cartItem = null;
    button.addEventListener('click', function() {

        cartTotal++;
        productQuantity++;

        totalPrice += productPrice;

       cartCount.textContent = formatNumber(cartTotal);

quantityCount.textContent = formatNumber(productQuantity);

productTotal.textContent = formatNumber(productQuantity * productPrice);
       if (!cartStarted) {

    cartItemsElement.textContent = '';

    cartStarted = true;

}

if (cartItem === null) {

    cartItem = document.createElement('li');

    const itemName = document.createElement('span');
    itemName.className = 'cart-item-name';
    const decreaseButton = document.createElement('button');
decreaseButton.type = 'button';
decreaseButton.textContent = '−';

const increaseButton = document.createElement('button');
increaseButton.type = 'button';
increaseButton.textContent = '+';
    const removeButton = document.createElement('button');
    increaseButton.addEventListener('click', function() {

    productQuantity++;
    cartTotal++;
    totalPrice += productPrice;

    quantityCount.textContent = productQuantity;

  productTotal.textContent =
    formatNumber(productQuantity * productPrice);

    cartCount.textContent = formatNumber(cartTotal);

    cartTotalPrice.textContent = formatNumber(totalPrice);

cartSummaryTotal.textContent = formatNumber(totalPrice);
  updateCartItemText(itemName, productCard, productPrice, productQuantity);
});


decreaseButton.addEventListener('click', function() {

    if (productQuantity > 1) {

        productQuantity--;
        cartTotal--;
        totalPrice -= productPrice;

        quantityCount.textContent = formatNumber(productQuantity);

        productTotal.textContent =
            formatNumber(productQuantity * productPrice);

        cartCount.textContent = formatNumber(cartTotal);

        cartTotalPrice.textContent = formatNumber(totalPrice);

        cartSummaryTotal.textContent = formatNumber(totalPrice);

        updateCartItemText(itemName, productCard, productPrice, productQuantity);

    }

});
    removeButton.type = 'button';
    removeButton.className = 'remove-item';
    removeButton.textContent = '🗑 حذف';

    removeButton.addEventListener('click', function() {

        cartTotal -= productQuantity;
        totalPrice -= productQuantity * productPrice;

        productQuantity = 0;

        quantityCount.textContent = 0;
        productTotal.textContent = 0;

        cartCount.textContent = formatNumber(cartTotal);
        cartTotalPrice.textContent = formatNumber(totalPrice);
        cartSummaryTotal.textContent = formatNumber(totalPrice);
        cartItem.remove();
        cartItem = null;

        if (cartItemsElement.children.length === 0) {

            const emptyMessage = document.createElement('li');
            emptyMessage.textContent = 'هنوز محصولی انتخاب نشده است.';
            cartItemsElement.appendChild(emptyMessage);

            cartStarted = false;

        }

    });

   cartItem.appendChild(itemName);
cartItem.appendChild(decreaseButton);
cartItem.appendChild(increaseButton);
cartItem.appendChild(removeButton);

    cartItemsElement.appendChild(cartItem);

}

updateCartItemText(
    cartItem.querySelector('.cart-item-name'),
    productCard,
    productPrice,
    productQuantity
);
cartDetails.style.display = 'block';
cartTotalPrice.textContent = formatNumber(totalPrice);
cartSummaryTotal.textContent = formatNumber(totalPrice);
    });

});
const savedLanguage = localStorage.getItem('preferredLanguage');

changeLanguage(savedLanguage === 'en' ? 'en' : 'fa');