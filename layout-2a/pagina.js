{
  const $ = id => document.getElementById(id);
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vídeos: a capa vira player no lugar; só um toca por vez.
  let aberto = null;
  const fechar = () => { if (aberto) { aberto.quadro.replaceWith(aberto.link); aberto = null; } };
  const filme = $('filme');
  filme.querySelectorAll('a').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    fechar();
    const nome = link.querySelector('b').textContent;
    const quadro = document.createElement('div');
    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&rel=0&playsinline=1`;
    video.title = nome;
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.allowFullscreen = true;
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    quadro.append(video, link.querySelector('b').cloneNode(true), link.querySelector('span').cloneNode(true));
    link.replaceWith(quadro);
    aberto = { quadro, link };
    quadro.parentElement.scrollIntoView({ block: 'nearest', inline: 'start' });
  }));
  const andar = lado => filme.scrollBy({ left: lado * (filme.firstElementChild.offsetWidth + 20), behavior: calmo ? 'auto' : 'smooth' });
  $('antes').addEventListener('click', () => andar(-1));
  $('depois').addEventListener('click', () => andar(1));
  filme.addEventListener('keydown', e => {
    if (e.target !== filme || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    andar(e.key === 'ArrowRight' ? 1 : -1);
  });

  // Pedido: o balão mostra a mensagem enquanto a pessoa escolhe.
  const form = $('pedido');
  const marcado = nome => form.querySelector(`[name=${nome}]:checked`)?.value;
  const escrever = () => {
    const linhas = [
      ['Festa', marcado('tipo')],
      ['Público', marcado('gente')],
      ['Local', $('cidade').value.trim()],
      ['Data', $('data').value.split('-').reverse().join('/')],
      ['Nome', $('nome').value.trim()],
    ].filter(([, v]) => v).map(([n, v]) => `${n}: ${v}`);
    const texto = ['Olá! Quero um orçamento para o show do Juarez Falcão.', ...linhas].join('\n');
    $('balao').textContent = texto;
    $('enviar').href = `https://wa.me/5563992508814?text=${encodeURIComponent(texto)}`;
  };
  form.addEventListener('input', escrever);
  form.addEventListener('submit', e => { e.preventDefault(); escrever(); $('enviar').click(); });
  escrever();

  if (Date.now() > Date.parse($('proximo').dataset.fim)) $('proximo').hidden = $('ja').hidden = true;

  // Movimento ligado à rolagem: fundo e foto em profundidade, ritmos correndo para os lados.
  const topo = document.querySelector('.topo');
  const hero = document.querySelector('.hero');
  const faixas = [...document.querySelectorAll('.corre')];
  let pedido = false;
  const rolar = () => {
    pedido = false;
    topo.classList.toggle('cheio', scrollY > hero.offsetHeight * .7);
    if (calmo) return;
    if (scrollY < innerHeight * 1.2) hero.style.setProperty('--rola', scrollY);
    faixas.forEach(f => {
      const meio = f.getBoundingClientRect().top - innerHeight / 2;
      if (Math.abs(meio) < innerHeight * 1.2) f.style.setProperty('--vai', `${f.dataset.lado * -meio * .5 - (f.dataset.lado < 0 ? innerWidth * .25 : 0)}px`);
    });
  };
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(rolar); } }, { passive: true });
  rolar();

  if (!calmo) {
    const entrada = new IntersectionObserver(l => l.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) { target.classList.add('visto'); entrada.unobserve(target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.linha, .filme, .nota, .palcos h2, .palcos li, article > *, .contratar h2, .campos > *, .conversa').forEach(e => {
      if (e.matches('.palcos li')) e.style.setProperty('--n', [...e.parentElement.children].indexOf(e) % 3);
      e.classList.add('entra');
      entrada.observe(e);
    });
    document.documentElement.classList.add('anima');
  }
}
