const btnMenu = document.getElementById('btn-menu');
const sidebar = document.getElementById('side-bar');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

btnMenu.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);