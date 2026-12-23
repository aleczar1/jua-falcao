{
  const $ = id => document.getElementById(id);
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vídeos: a foto do varal abre em uma janela, com anterior e próximo.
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

  // Postal: vira a mensagem do WhatsApp.
  const postal = $('pedido');
  const escrever = () => {
    const linhas = [
      ['Nome', $('nome').value.trim()],
      ['Cidade', $('cidade').value.trim()],
      ['Data', $('data').value.split('-').reverse().join('/')],
      ['A festa', $('recado').value.trim()],
    ].filter(([, v]) => v).map(([n, v]) => `${n}: ${v}`);
    $('enviar').href = `https://wa.me/5563992508814?text=${encodeURIComponent(['Olá! Quero um orçamento para o show do Juarez Falcão.', ...linhas].join('\n'))}`;
  };
  postal.addEventListener('input', escrever);
  // Cada tipo de festa já começa o recado do postal, sem apagar o que a pessoa escreveu.
  const tipos = [...document.querySelectorAll('#festas a')];
  tipos.forEach(a => a.addEventListener('click', () => {
    const r = $('recado');
    if (!r.value.trim() || tipos.some(t => t.textContent === r.value)) r.value = a.textContent;
    escrever();
  }));
  postal.addEventListener('submit', e => { e.preventDefault(); escrever(); $('enviar').click(); });
  escrever();

  if (Date.now() > Date.parse($('proximo').dataset.fim)) $('proximo').hidden = true;

  document.querySelector('.lampadas').innerHTML = Array.from({ length: 13 }, (_, i) => `<i style="--q:${Math.round(26 * (1 - ((i - 6) / 6) ** 2))};--e:-${(i * 7) % 5 * .4}s"></i>`).join('');

  // Rolagem: o sol se põe, os guarda-sóis giram e o barco desce o rio.
  const cena = document.querySelector('.cena');
  const hero = document.querySelector('.hero');
  const ritmos = document.querySelector('.ritmos');
  const curso = $('curso');
  const agua = $('agua');
  const comprimento = agua.getTotalLength();
  const limitar = v => Math.min(Math.max(v, 0), 1);
  const barco = t => {
    const p = agua.getPointAtLength(t * comprimento);
    const leito = $('leito').getBoundingClientRect();
    const base = curso.getBoundingClientRect();
    $('barco').style.visibility = 'visible';
    $('barco').style.transform = `translate(${leito.left - base.left + p.x / 200 * leito.width}px,${p.y / 1000 * leito.height}px)`;
  };
  let pedido = false;
  const rolar = () => {
    pedido = false;
    if (calmo) { barco(0); return; }
    const sobra = hero.offsetHeight - innerHeight;
    if (scrollY < hero.offsetHeight) cena.style.setProperty('--p', limitar(scrollY / sobra).toFixed(3));
    const r = ritmos.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) ritmos.style.setProperty('--giro', ((innerHeight - r.top) * .12).toFixed(1));
    const c = curso.getBoundingClientRect();
    if (c.top < innerHeight && c.bottom > -200) barco(limitar((innerHeight * .55 - c.top) / c.height) * .97 + .015);
  };
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(rolar); } };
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
    document.querySelectorAll('section:not(.hero) > h2, section > p, .sentado, .varal a, .ritmos li, .proximo, .curso li, .historia > *').forEach(e => {
      const item = e.closest('li');
      if (item) e.style.setProperty('--n', [...item.parentElement.children].indexOf(item) % 4);
      e.classList.add('entra');
      entrada.observe(e);
    });
  }
}
