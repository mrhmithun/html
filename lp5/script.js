document.addEventListener('DOMContentLoaded',function(e) {
    var menu = document.getElementById('menu');
    var btn = document.getElementById('menu_toggle');
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        menu.classList.toggle('opened');
    });
});