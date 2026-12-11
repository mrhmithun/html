var mainCard = document.querySelector('.main-card');
var products = document.querySelectorAll('.main-card-product img');
products.forEach((product) => {
    product.addEventListener('click', function() {
        var img = product.dataset.url;
        mainCard.style.backgroundImage = `url("${img}")`;
    });
});