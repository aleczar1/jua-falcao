{
  const WHATSAPP = '5563992508814';
  const link = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const campo = id => document.getElementById(id).value.trim();

  const ABERTURA = 'Olá! Quero um orçamento para o show do Juarez Falcão.';
  document.querySelectorAll('[data-zap]').forEach(a => { a.href = link(ABERTURA); });

  // Monta a mensagem do WhatsApp só com os campos preenchidos.
  const form = document.getElementById('pedido');
  const enviar = document.getElementById('enviar');
  const atualizar = () => {
    const linhas = [
      ['Nome', campo('nome')],
      ['Evento', campo('tipo')],
      ['Cidade', campo('cidade')],
      ['Data', campo('data').split('-').reverse().join('/')],
      ['Público esperado', campo('publico')],
      ['Detalhes', campo('detalhes')],
    ].filter(([, valor]) => valor).map(([nome, valor]) => `${nome}: ${valor}`);
    enviar.href = link([ABERTURA, ...linhas].join('\n'));
  };
  form.addEventListener('input', atualizar);
  form.addEventListener('submit', e => { e.preventDefault(); atualizar(); enviar.click(); });
  atualizar();

  // Cada tipo de festa leva ao pedido já com o tipo escolhido.
  document.querySelectorAll('#festas a').forEach(a => a.addEventListener('click', () => {
    document.getElementById('tipo').value = a.textContent;
    form.dispatchEvent(new Event('input'));
  }));

  // O próximo show some sozinho depois da data em data-fim.
  const proximo = document.getElementById('proximo');
  if (Date.now() > Date.parse(proximo.dataset.fim)) {
    proximo.hidden = true;
    document.getElementById('abada-proximo')?.remove();
  }

  // Player do trio: a capa só vira YouTube depois do clique, para a página abrir leve.
  const trio = document.getElementById('trio');
  const tela = document.getElementById('tela');
  const itens = [...document.querySelectorAll('#lista a')];
  const marcar = item => itens.forEach(a => {
    if (a === item) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const tocar = item => {
    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${item.dataset.youtube}?autoplay=1&rel=0&playsinline=1`;
    video.title = item.querySelector('b').textContent;
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.allowFullscreen = true;
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    tela.replaceChildren(video);
    trio.classList.add('tocando');
    marcar(item);
  };
  const capa = item => {
    const a = document.createElement('a');
    a.className = 'capa';
    a.href = item.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = '<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#ffc21a" d="M14 0h82L82 96H0z"/><path fill="#08083a" d="M36 26v44l36-22z"/></svg><b></b><span>Assistir</span>';
    const foto = item.querySelector('img').cloneNode();
    foto.loading = 'eager';
    a.prepend(foto);
    a.querySelector('b').textContent = item.querySelector('b').textContent;
    a.addEventListener('click', e => { e.preventDefault(); tocar(item); });
    tela.replaceChildren(a);
    marcar(item);
  };
  itens.forEach(item => item.addEventListener('click', e => {
    e.preventDefault();
    tocar(item);
    tela.scrollIntoView({ block: 'center' });
  }));
  capa(itens[0]);

  // Fitinhas penduradas: cores, alturas e balanço fixos por índice.
  const fitas = document.querySelector('.fitas');
  if (fitas) for (let i = 0; i < 17; i++) {
    const f = document.createElement('i');
    f.textContent = 'Lembrança do show do Juarez Falcão  ✦  '.repeat(3);
    f.style.cssText = `--c:${['#d90f57', '#10b9b1', '#fff', '#08083a'][i % 4]};--t:${i % 4 === 2 ? '#08083a' : '#fff'};--h:${58 + (i * 37) % 40}%;--d:${3 + (i * 5) % 4 * .5}s;--e:-${(i * 7) % 5}s`;
    fitas.append(f);
  }

  // Destaca no menu a seção que está na tela.
  const menu = [...document.querySelectorAll('.topo nav a, .barra a')];
  const vigia = new IntersectionObserver(lista => lista.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) menu.forEach(a => a.classList.toggle('aqui', a.hash === '#' + target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => vigia.observe(s));

  // Os elementos entram quando aparecem na tela, uma vez só.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const entrada = new IntersectionObserver(vistos => vistos.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      entrada.unobserve(target);
      target.classList.add('visto');
      if (target.classList.contains('numero')) contar(target.querySelector('strong'));
    }), { rootMargin: '0px 0px -8% 0px' });

    const contar = alvo => {
      const inicio = performance.now();
      const passo = agora => {
        const t = Math.min((agora - inicio) / 1400, 1);
        alvo.textContent = `${Math.round(130 * (1 - (1 - t) ** 3))} mil`;
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    };

    // data-entra="x,y" diz de onde o elemento vem; vazio, ele sobe.
    document.querySelectorAll('[data-entra], .trio').forEach(e => {
      const [x, y] = (e.dataset.entra || '').split(',');
      if (e.matches('li, dl > div')) e.style.setProperty('--n', [...e.parentElement.children].indexOf(e) % 5);
      if (y) { e.style.setProperty('--x', x); e.style.setProperty('--y', y); }
      e.classList.add('entra');
      entrada.observe(e);
    });
    document.documentElement.classList.add('anima');
  }
}
