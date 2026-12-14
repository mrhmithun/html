var mainCard = document.querySelector('.main-card');
var products = document.querySelectorAll('.main-card-product img');
products.forEach((product) => {
    product.addEventListener('click', function() {
        var data = product.dataset;
        mainCard.style.backgroundImage = `url("${data.url}")`;
        //var hero = document.querySelector('.main-card');
        var price = mainCard.querySelector('.price');
        var details = mainCard.querySelector('.main-card-footer-text');
        var rating = mainCard.querySelector('.rating-number');
        price.innerText = `$${data.price}`;
        details.innerText = data.desc;
        rating.innerText = data.productRating;
    });
});