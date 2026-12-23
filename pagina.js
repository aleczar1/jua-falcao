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

  // A faixa "Próximo show" some sozinha depois da data em data-fim.
  const proximo = document.getElementById('proximo');
  if (Date.now() > Date.parse(proximo.dataset.fim)) proximo.hidden = true;
}
