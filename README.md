# Injeplast New: site institucional

Site institucional da **Injeplast New**, indústria de injeção plástica. Apresenta a empresa, missão e valores, segmentos atendidos e um formulário de contato que envia as solicitações por email.

> Projeto de propriedade da Injeplast New. Este repositório guarda o código e o histórico de desenvolvimento do site.

## Tecnologias

- **HTML, CSS e JavaScript** puros, sem framework
- **EmailJS** para enviar o formulário de contato direto do navegador
- **Node.js + Express** para servir o site com compressão GZIP e cache

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)

## Funcionalidades

- Layout responsivo com CSS Grid e Flexbox
- Carrossel de fotos com troca automática, pausa ao passar o mouse e foto ampliada (lightbox) ao clicar
- Animações de entrada conforme a página rola
- Formulário de contato com validação, estado de "Enviando..." e mensagem de erro amigável

## Como rodar

Pré-requisito: Node.js 18 ou mais novo.

```bash
npm install
npm start
```

O site abre em `http://localhost:3000`. Para usar outra porta: `PORT=8080 npm start`.

O servidor entrega só as pastas públicas (`assets/`, `css/`, `scripts/` e o `index.html`). Arquivos como `server.js`, `package.json` e `node_modules/` não ficam acessíveis pelo navegador.

## Estrutura

```text
├── assets/
│   ├── icons/        # ícones das seções
│   └── img/          # logotipo e fotos do carrossel
├── css/
│   └── styles.css    # estilos e layouts
├── scripts/
│   ├── email.js      # envio do formulário pelo EmailJS
│   └── script.js     # carrossel, lightbox, rolagem e animações
├── index.html        # página do site
├── server.js         # servidor Express
└── package.json
```

## Formulário de contato (EmailJS)

A chave usada em `scripts/email.js` é a chave **pública** do EmailJS, feita para ficar no navegador. Para ninguém usar a conta a partir de outro site, restrinja os domínios permitidos no painel do EmailJS (Account → Security). Os IDs do serviço e do template ficam no mesmo arquivo.

## Licença

Todos os direitos reservados à Injeplast New.
