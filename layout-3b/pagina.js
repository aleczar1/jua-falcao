{
  const $ = id => document.getElementById(id);
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vídeos: cada item abre em uma janela, com anterior e próximo.
  const fotos = [...document.querySelectorAll('#varal a')];
  const cinema = $('cinema');
  let atual = 0;
  const passar = n => {
    atual = (n + fotos.length) % fotos.length;
    const foto = fotos[atual];
    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${foto.dataset.youtube}?autoplay=1&rel=0&playsinline=1`;
    video.title = foto.querySelector('b').textContent;
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.allowFullscreen = true;
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    $('tela').replaceChildren(video);
    $('nomeVideo').textContent = video.title;
  };
  fotos.forEach((foto, i) => foto.addEventListener('click', e => { e.preventDefault(); passar(i); cinema.showModal(); }));
  $('volta').addEventListener('click', () => passar(atual - 1));
  $('vai').addEventListener('click', () => passar(atual + 1));
  $('fecha').addEventListener('click', () => cinema.close());
  cinema.addEventListener('click', e => { if (e.target === cinema) cinema.close(); });
  cinema.addEventListener('close', () => $('tela').replaceChildren());

  // Pedido: vira a mensagem do WhatsApp.
  const pedido = $('pedido');
  const escrever = () => {
    const linhas = [
      ['Nome', $('nome').value.trim()],
      ['Cidade', $('cidade').value.trim()],
      ['Data', $('data').value.split('-').reverse().join('/')],
      ['A festa', $('recado').value.trim()],
    ].filter(([, v]) => v).map(([n, v]) => `${n}: ${v}`);
    $('enviar').href = `https://wa.me/5563992508814?text=${encodeURIComponent(['Olá! Quero um orçamento para o show do Juarez Falcão.', ...linhas].join('\n'))}`;
  };
  pedido.addEventListener('input', escrever);
  // Cada tipo de festa já começa o recado, sem apagar o que a pessoa escreveu.
  const tipos = [...document.querySelectorAll('#festas a')];
  tipos.forEach(a => a.addEventListener('click', () => {
    const r = $('recado');
    if (!r.value.trim() || tipos.some(t => t.textContent === r.value)) r.value = a.textContent;
    escrever();
  }));
  pedido.addEventListener('submit', e => { e.preventDefault(); escrever(); $('enviar').click(); });
  escrever();

  if (Date.now() > Date.parse($('proximo').dataset.fim)) $('proximo').hidden = true;

  // Rolagem: o sol se põe, o barco segue viagem e as boias giram.
  const cena = document.querySelector('.cena');
  const hero = document.querySelector('.hero');
  const ritmos = document.querySelector('.ritmos');
  let pedida = false;
  const rolar = () => {
    pedida = false;
    if (calmo) return;
    if (scrollY < hero.offsetHeight) cena.style.setProperty('--p', Math.min(scrollY / (hero.offsetHeight - innerHeight), 1).toFixed(3));
    const r = ritmos.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) ritmos.style.setProperty('--giro', ((innerHeight - r.top) * .1).toFixed(1));
  };
  const pedir = () => { if (!pedida) { pedida = true; requestAnimationFrame(rolar); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  if (!calmo) document.documentElement.classList.add('anima');
  rolar();

  const menu = [...document.querySelectorAll('.menu a')];
  const vigia = new IntersectionObserver(l => l.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) menu.forEach(a => a.classList.toggle('aqui', a.hash === '#' + target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach(s => vigia.observe(s));

  if (!calmo) {
    const entrada = new IntersectionObserver(l => l.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) { target.classList.add('visto'); entrada.unobserve(target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('section:not(.hero) > h2, section > p, .janelas li, .ritmos li, .placas li, .historia > :not(.pier), .passagem').forEach(e => {
      const item = e.closest('li');
      if (item) e.style.setProperty('--n', [...item.parentElement.children].indexOf(item) % 4);
      e.classList.add('entra');
      entrada.observe(e);
    });
  }
}
