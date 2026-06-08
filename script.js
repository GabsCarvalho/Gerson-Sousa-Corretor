const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
});
document.querySelectorAll('.fade').forEach(el => observer.observe(el));

document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        const targetPosition = target.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1500;

        let start = null;

        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    });
});

document.querySelectorAll('.read-more-btn').forEach(button => {
    button.addEventListener('click', () => {
        const text = button.previousElementSibling;

        text.classList.toggle('collapsed');

        if (text.classList.contains('collapsed')) {
            button.innerText = 'Ler mais';
        } else {
            button.innerText = 'Ler menos';
        }
    });
});

const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('nav-menu');
const overlay = document.getElementById('menu-overlay');

function toggleMenu() {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
}

toggle.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

/* Fecha ao clicar em link */
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });
});

async function carregarImoveis() {

    const URL_API = "https://script.google.com/macros/s/AKfycbw1cOvwylZwUX7oJ_7Di8GvWU_9K2fWbEUpu1mdk9oySxWYSdhG-chWVo8xBppqFMU/exec";

    const grid = document.getElementById("imoveis-grid");

    try {

        const resposta = await fetch(URL_API);

        const imoveis = await resposta.json();

        grid.innerHTML = "";

        if (imoveis.length === 0) {

            grid.innerHTML =
                "<p>Nenhum imóvel disponível no momento.</p>";

            return;
        }

        imoveis.forEach(imovel => {

            grid.innerHTML += `
                <div class="imovel-card">

                    <img
                        src="${imovel["Imagem do imóvel"]}"
                        alt="${imovel["Título"]}"
                    >

                    <div class="imovel-info">

                        <h3>
                            ${imovel["Título"]}
                        </h3>

                        <p class="localizacao">
                            ${imovel["Tipo"]} • ${imovel["Bairro"]}
                        </p>

                        <p class="descricao">
                            ${imovel["Destaque do imóvel"]}
                        </p>

                        <div class="valor">
                            ${imovel["Valor"]}
                        </div>

                        <a
                            href="${imovel["Link"]}"
                            target="_blank"
                            class="btn-imovel"
                        >
                            Ver Imóvel
                        </a>

                    </div>

                </div>
            `;
        });

    } catch (erro) {

        console.error(erro);

        grid.innerHTML =
            "<p>Erro ao carregar os imóveis.</p>";
    }
}

document.addEventListener(
    "DOMContentLoaded",
    carregarImoveis
);