const menu = document.getElementById('menu');
menu.querySelector('button').addEventListener('click', () => {
  menu.classList.toggle('menu-activo');
});
