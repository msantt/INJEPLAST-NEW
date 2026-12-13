// Painel de acessibilidade: ouvir a página, tamanho da letra e alto contraste.
// A leitura usa a Web Speech API (speechSynthesis), que já vem no navegador:
// não tem custo, não precisa de servidor e funciona no celular.
// Documentação: https://developer.mozilla.org/pt-BR/docs/Web/API/SpeechSynthesis

(function () {
    const raiz = document.documentElement;
    const botao = document.getElementById('a11y-botao');
    const painel = document.getElementById('a11y-painel');
    const btnOuvir = document.getElementById('a11y-ouvir');
    const btnContraste = document.getElementById('a11y-contraste');

    // ---------- Preferências guardadas entre visitas ----------
    const CHAVE = 'injeplast-acessibilidade';
    const prefs = JSON.parse(localStorage.getItem(CHAVE) || '{"escala":100,"contraste":false}');

    function aplicar() {
        raiz.style.fontSize = prefs.escala + '%';
        raiz.classList.toggle('alto-contraste', prefs.contraste);
        btnContraste.setAttribute('aria-pressed', prefs.contraste);
        localStorage.setItem(CHAVE, JSON.stringify(prefs));
    }

    aplicar();

    // ---------- Abrir e fechar o painel ----------
    function abrirPainel(abrir) {
        painel.hidden = !abrir;
        botao.setAttribute('aria-expanded', abrir);
        if (abrir) btnOuvir.focus();
    }

    botao.addEventListener('click', () => abrirPainel(painel.hidden));

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !painel.hidden) {
            abrirPainel(false);
            botao.focus();
        }
    });

    // ---------- Tamanho da letra (de 100% a 150%) ----------
    document.getElementById('a11y-maior').addEventListener('click', () => {
        prefs.escala = Math.min(prefs.escala + 10, 150);
        aplicar();
    });

    document.getElementById('a11y-menor').addEventListener('click', () => {
        prefs.escala = Math.max(prefs.escala - 10, 100);
        aplicar();
    });

    // ---------- Alto contraste ----------
    btnContraste.addEventListener('click', () => {
        prefs.contraste = !prefs.contraste;
        aplicar();
    });

    document.getElementById('a11y-resetar').addEventListener('click', () => {
        prefs.escala = 100;
        prefs.contraste = false;
        pararLeitura();
        aplicar();
    });

    // ---------- Ouvir a página ----------
    if (!('speechSynthesis' in window)) {
        btnOuvir.hidden = true; // navegador sem suporte: some com o botão
        return;
    }

    const voz = window.speechSynthesis;
    let lendo = false;
    let marcado = null;

    function vozPortugues() {
        const vozes = voz.getVoices();
        return vozes.find(v => v.lang === 'pt-BR') || vozes.find(v => v.lang.startsWith('pt'));
    }

    // Lê bloco por bloco (título, parágrafo, item de lista). Um texto gigante
    // de uma vez só costuma ser cortado no meio pelo Chrome.
    function blocosParaLer() {
        const alturaHeader = document.querySelector('header').offsetHeight;
        return [...document.querySelectorAll('main h1, main h2, main h3, main p, main li, main label, footer p')]
            .filter(el => el.offsetParent !== null && el.innerText.trim() !== '')
            .filter(el => el.getBoundingClientRect().bottom > alturaHeader); // começa do que está na tela
    }

    function marcar(el) {
        if (marcado) marcado.classList.remove('a11y-lendo');
        marcado = el;
        if (el) {
            el.classList.add('a11y-lendo');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    function pararLeitura() {
        lendo = false;
        voz.cancel();
        marcar(null);
        btnOuvir.textContent = 'Ouvir a página';
        btnOuvir.setAttribute('aria-pressed', 'false');
    }

    function lerPagina() {
        const blocos = blocosParaLer();
        if (blocos.length === 0) return;

        lendo = true;
        btnOuvir.textContent = 'Parar leitura';
        btnOuvir.setAttribute('aria-pressed', 'true');

        blocos.forEach((el, i) => {
            const fala = new SpeechSynthesisUtterance(el.innerText);
            fala.lang = 'pt-BR';
            fala.voice = vozPortugues() || null;
            fala.rate = 1;
            fala.onstart = () => marcar(el);
            if (i === blocos.length - 1) fala.onend = pararLeitura;
            voz.speak(fala);
        });
    }

    btnOuvir.addEventListener('click', () => (lendo ? pararLeitura() : lerPagina()));
})();


// ---------- VLibras: tradução para Libras, do Governo Federal ----------
// O script é carregado no index.html. Se ele não carregar (sem internet,
// site do governo fora do ar), a página continua funcionando normalmente.
window.addEventListener('load', () => {
    if (window.VLibras) {
        new window.VLibras.Widget('https://vlibras.gov.br/app');
    }
});
