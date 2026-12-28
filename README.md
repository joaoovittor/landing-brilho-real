# Brilho Real — Estética Automotiva Premium

Landing page para o estúdio Brilho Real, em Ponte Nova (MG), com foco em apresentar os serviços de detalhamento automotivo e facilitar pedidos de orçamento pelo WhatsApp.

## Recursos

- Layout responsivo com navegação mobile acessível por teclado.
- Cards de serviço com detalhes, comparativo de imagens e mensagem personalizada no WhatsApp.
- Seções de resultados, estúdio, avaliações e perguntas frequentes.
- Imagens WebP com variantes responsivas, carregamento adiado abaixo da primeira tela e prioridade para a imagem principal.
- Animações de entrada e respeito à preferência por movimento reduzido.

## Tecnologias e organização

- HTML semântico, CSS moderno e JavaScript ES Modules nativo, sem dependências de runtime.
- `css/style.css` importa os módulos de estilos (`base.css`, `sections.css`, `overlays.css` e `responsive.css`).
- `css/style.min.css` é a folha agrupada e minificada carregada pela página.
- `js/app.js` importa os módulos de navegação, FAQ, animações de scroll e modais.
- Fotografias e avatares otimizados ficam em `img/`; as imagens de serviço dos modais ficam em `img/antes-depois/`.

## Executar localmente

Sirva o projeto por HTTP para que o navegador carregue os módulos JavaScript:

```powershell
py -m http.server 8000
```

Abra `http://localhost:8000`. Também é possível usar a extensão Live Server do VS Code. Não abra o HTML diretamente por `file://`.

## Atualizar o CSS de produção

Após editar os módulos CSS, regenere o arquivo minificado com Node.js:

```powershell
node scripts/build-css.mjs
```

O comando não instala dependências; ele agrupa os arquivos importados por `css/style.css` e atualiza `css/style.min.css`.

## Identidade visual

- Fundo: `#0D0D0F`
- Superfícies: `#141417`
- Destaque: `#FF1E27`
- Texto secundário: `#A1A1AA`
- Tipografia: Plus Jakarta Sans e Inter, servidas pelo Google Fonts.

## Créditos dos ícones

Os ícones lineares utilizados no projeto foram obtidos via [Flaticon](https://flaticon.com), com atribuição aos respectivos autores:

- Ícones por [kornkun](https://flaticon.com), via Flaticon.
- Ícones por [Ferdinand](https://flaticon.com), via Flaticon.
- Ícones por [shmai](https://flaticon.com), via Flaticon.
- Ícones por [Karacis](https://flaticon.com), via Flaticon.
- Ícones por [Magnific](https://flaticon.com), via Flaticon.
- Ícones por [Chanut](https://flaticon.com), via Flaticon.

---

Criado por **[João Vitor]** — _Desenvolvedor Front-End Freelancer_

[LinkedIn](https://www.linkedin.com/in/joaoovittor/) | [WhatsApp](https://wa.me/31984519234)
