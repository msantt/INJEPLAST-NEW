
        // Smooth scroll para links de navegação
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Header com efeito ao scroll
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                header.style.boxShadow = '0 2px 30px rgba(60, 179, 113, 0.2)';
            } else {
                header.style.boxShadow = '0 2px 20px rgba(60, 179, 113, 0.1)';
            }
            
            lastScroll = currentScroll;
        });

        // Animações de entrada ao scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card, .cliente-card, .info-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

    let currentIndex = 0;

    function moveSlide(direction) {
    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slides img').length;
    const slideWidth = document.querySelector('.carrossel-div').offsetWidth;

    currentIndex += direction;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }

    const offset = -currentIndex * slideWidth;
    slides.style.transform = `translateX(${offset}px)`;
}

// Troca de slide sozinho a cada 5 segundos
let tempoSlide = 5000;
let slideTimer;

// Função para iniciar/reiniciar o tempo
function iniciarAutoPlay() {
    stopAutoPlay(); // Garante que não existam dois timers rodando juntos
    slideTimer = setInterval(() => {
        moveSlide(1);
    }, tempoSlide);
}

// Função para parar o tempo
function stopAutoPlay() {
    clearInterval(slideTimer);
}

// Seleciona seu carrossel
const carrosselArea = document.querySelector('.carrossel-div');

// Eventos de Mouse
carrosselArea.addEventListener('mouseenter', stopAutoPlay); // Pausa ao entrar
carrosselArea.addEventListener('mouseleave', iniciarAutoPlay); // Reinicia ao sair

// Inicia o carrossel pela primeira vez
iniciarAutoPlay();



// Lightbox: clicar numa foto do carrossel abre ela ampliada
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function abrirLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.style.display = 'flex';
    stopAutoPlay();
    // Pequeno atraso para a animação de escala funcionar
    setTimeout(() => lightbox.classList.add('ativo'), 10);
}

function fecharLightbox() {
    lightbox.classList.remove('ativo');
    // Espera a animação acabar para esconder
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 300);
    iniciarAutoPlay();
}

document.querySelectorAll('.slide-item').forEach(item => {
    item.addEventListener('click', () => abrirLightbox(item.querySelector('img')));
});
lightbox.addEventListener('click', fecharLightbox);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('ativo')) fecharLightbox();
});

// Função para ativar o efeito
function aplicarRevelacao() {
    const elementos = document.querySelectorAll('.revelar');
    
    // Se o navegador for muito antigo ou der erro, mostra tudo de vez
    if (!('IntersectionObserver' in window)) {
        elementos.forEach(el => el.style.opacity = "1");
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visivel');
            } else {
                // Remove se quiser que suma ao subir o scroll
                entry.target.classList.remove('visivel');
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => observer.observe(el));
}

// Executa assim que o HTML carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarRevelacao);
} else {
    aplicarRevelacao();
}

// Menu do celular: o botão de três tracinhos abre e fecha a lista de links
const menuBotao = document.querySelector('.menu-botao');
const menuLinks = document.getElementById('menu-links');

function abrirMenu(abrir) {
    menuLinks.classList.toggle('aberto', abrir);
    menuBotao.setAttribute('aria-expanded', abrir);
    menuBotao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}

menuBotao.addEventListener('click', () => {
    abrirMenu(!menuLinks.classList.contains('aberto'));
});

// Fecha o menu depois de escolher uma seção
menuLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => abrirMenu(false));
});

// Link "Pular para o conteúdo": além de rolar, leva o foco do teclado pro conteúdo
document.querySelector('.pular-conteudo').addEventListener('click', () => {
    document.getElementById('conteudo').focus({ preventScroll: true });
});
