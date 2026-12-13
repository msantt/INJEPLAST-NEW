// Chave pública do EmailJS (aba Account do painel). Ela é feita para ficar no navegador:
// a proteção é restringir os domínios permitidos no painel do EmailJS.
emailjs.init("4WUf15XkOtazti_hq");

const btn = document.querySelector('.submit-button');
const form = document.querySelector('.contato-form form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    btn.innerText = 'Enviando...';
    btn.disabled = true;

    emailjs.sendForm('service_tsd0p6i', 'template_edj0uid', this)
        .then(() => {
            btn.innerText = 'Enviar Solicitação';
            btn.disabled = false;
            alert('Solicitação enviada com sucesso!');
            this.reset();
        }, (err) => {
            btn.innerText = 'Enviar Solicitação';
            btn.disabled = false;
            console.error('Falha no EmailJS:', err);
            alert('Não foi possível enviar agora. Tente de novo ou fale com a gente pelo WhatsApp.');
        });
});