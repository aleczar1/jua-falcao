# Landing page do show de Juarez Falcão

Site estático, sem build. Abra `index.html` no navegador ou publique a pasta inteira em qualquer hospedagem.

- WhatsApp: troque `5563992508814` em `pagina.js` e nos links de `index.html`.
- Vídeos: cada vídeo é um `<li>` da lista `#lista` em `index.html`. Copie um item e troque o id em `data-youtube`, o link, a capa (`img/videos/`), o título e a legenda. O player precisa que o site esteja publicado (não toca abrindo o arquivo direto).
- Próximo show: edite a faixa `#proximo` em `index.html`. Ela some sozinha depois da data em `data-fim`.
- Domínio: ao definir, coloque o endereço completo em `og:image` para a imagem aparecer nos compartilhamentos.

## Layouts em teste

- `index.html`: layout 1, carnaval de dia, com trio elétrico.
- `layout-1a/`: variação A do layout 1, com letra de pincel (Knewave) e fitinhas.
- `layout-1b/`: variação B do layout 1, com letra redonda (Rammetto One) e abadás.
- `layout-2/`: layout 2, show à noite. Usa as mesmas fotos e fontes da raiz.
- `layout-2a/`, `layout-2b/`, `layout-2c/`: show à noite com abertura nova, em azul, laranja e rosa neon. As cores ficam no `:root` de cada `estilo.css`.
- `layout-3/`: layout 3, pôr do sol na praia de rio. Usa as mesmas fotos e fontes da raiz.
- `layout-3a/`: variação A do layout 3, com letra gorda (Chango), palco 3D na areia, cangas, pranchas e comanda de quiosque.
- `layout-3b/`: variação B do layout 3, com letra de cartaz (Bahianita), barco de festa 3D, escotilhas, boias e passagem de embarque.

## Fontes dos textos

- Biografia e plays: https://www.palcomp3.com.br/juarezfalcao/
- Vídeos: todos do canal https://www.youtube.com/@juarezfalcaooficial
- Natal Encantado 2026: https://ncnews.com.br/2026/12/22/carreta-furacao-porto-nacional-natal/
- Festival Porto Verão 2026: https://portonacional.to.gov.br/noticias/5915/abertura-oficial-da-temporada-de-praia-marca-inicio-do-festival-porto-verao-2026-e-prefeito-anuncia-show-de-panda-no-aniversario-de-porto-nacional
- Porto Folia 2026: https://portalgildabonfim.com.br/porto-folia-2026-anuncia-chiclete-com-banana-vitinho-imperador-e-outros-grandes-shows/
- Carnaval de Gurupi 2026: https://gurupi.to.gov.br/2026/02/jefferson-moraes-e-bandas-regionais-embalam-folioes-na-segunda-noite-do-carnaval-de-gurupi-2026/
- Carnaval de Palmas 2025: https://conexaoto.com.br/2025/02/21/governo-anuncia-mais-de-20-atracoes-para-festa-de-carnaval-na-praca-dos-girassois
- Itacajá Verão 2017: https://conexaoto.com.br/2017/07/12/cavalgada-e-show-com-calcinha-preta-sao-atracoes-no-proximo-fim-de-semana-em-itacaja

## Marca

- Azul-marinho `#000066` e prata cromado, tirados dos logos oficiais.
- Fundo escuro: `logo.webp` e `jf.webp`. Fundo claro: `logo-azul.webp` e `jf-azul.webp`. `jf-branco.webp` serve de marca-d'água. `logo-branco.webp` teve o til clareado para aparecer em fundo colorido.
- Fotos `juarez-*.webp`: recortes das fotos de estúdio enviadas.

## Trio elétrico

`img/trio-*.webp` são renders 3D feitos com three.js. Para mudar cores ou peças, sirva `trio-3d/` junto com `img/` e o pacote `three`, abra `t.html?v=a` (ou `b`) e exporte `foto('t')` (trio) e `foto('f')` (grade da frente). `window.dados` traz a posição do telão usada em `.tela`.

`img/palco*.webp`, `img/barco*.webp` e `img/sombra-*.webp` saem de `trio-3d/praia.js` do mesmo jeito, em `p.html?v=p` (palco), `v=b` (barco) e `v=g0` a `g4` (guarda-sóis). O palco é cortado em 1046 px de altura.

## Luz do show à noite

`img/noite-*.webp` saem de `luz-palco/luz.py` (precisa de numpy, scipy e Pillow): `python3 luz-palco/luz.py a` (ou `b`, `c`) gera o fundo em pé, o fundo deitado e a foto do Juarez já com a luz do palco. Cores e foto de cada versão ficam no dicionário `V`.

## Abadás

`img/abada-*.webp` saem de `abada-tecido/abada.py` (numpy, scipy e Pillow). As cores de cada abadá ficam no fim do arquivo. `abada-luz.webp` traz as dobras e vai por cima do texto, para ele parecer estampado.

## Referências de layout

- https://www.ivetesangalo.com.br: agenda logo no começo, vídeo em destaque e links para ouvir.
- https://www.claudialeitte.com: botão de contratar em cada tipo de show.
- https://www.bandaeva.com.br: linha do tempo da carreira e redes sociais.
