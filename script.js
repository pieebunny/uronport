const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.getElementById('close');

// Abre o modal ao clicar no card da galeria
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalImg.classList.remove('zoomed'); // Reseta o zoom ao abrir
        modal.showModal();
    });
});

// Clique na imagem aberta dentro do modal para dar/tirar o ZOOM
modalImg.addEventListener('click', () => {
    modalImg.classList.toggle('zoomed');
});

// Fechar modal no botão X
closeModal.addEventListener('click', () => {
    modal.close();
});

// Fechar modal ao clicar fora da imagem
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.close();
    }
});

const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Adiciona a classe que faz o card subir e aparecer
                entry.target.classList.add("visible");
                // Para de observar depois que já apareceu uma vez
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 /* Aparece quando 15% do card entra na tela */
    });

    cards.forEach((card) => {
        observer.observe(card);
    });
});

window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollProgress").style.width = scrolled + "%";
});

document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Remove a classe 'active' de todos os botões e coloca no clicado
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            cards.forEach((card) => {
                // Se o filtro for 'all' ou o card tiver a classe do filtro selecionado
                if (filterValue === "all" || card.classList.contains(filterValue)) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });
});

function ordenarGaleria() {
    const galleryGrid = document.getElementById("galleryGrid");
    if (!galleryGrid) return;

    // Pega todos os cards
    const cards = Array.from(galleryGrid.querySelectorAll(".card"));

    // Ordena do mais antigo (2019) para o mais recente (2026+)
    cards.sort((a, b) => {
        const dateA = a.getAttribute("data-date") || "9999-12-31";
        const dateB = b.getAttribute("data-date") || "9999-12-31";
        
        // Compara os textos de data diretamente ("2019-01-01" vem antes de "2021-06-10")
        return dateA.localeCompare(dateB);
    });

    // Reinsere na ordem certa dentro da div
    cards.forEach(card => galleryGrid.appendChild(card));
}

// Executa a ordenação assim que a tela carrega
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ordenarGaleria);
} else {
    ordenarGaleria();
}