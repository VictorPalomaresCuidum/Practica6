const links = document.querySelectorAll('.navbar a');

links.forEach(link => {
    link.addEventListener('click', () => {

        links.forEach(nav => nav.classList.remove('active'));

        link.classList.add('active');
    });
});