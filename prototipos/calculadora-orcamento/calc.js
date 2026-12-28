// Calculadora de Orçamento de Serviço — Império Digital
// Código original, sem dependências. Funciona no navegador e no Node (testes).
(function (global) {
  'use strict';

  function num(v) {
    var n = Number(String(v == null ? '' : v).replace(',', '.'));
    return isFinite(n) && n > 0 ? n : 0;
  }
  function round2(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }

  // entrada: {horas, valorHora, materiais, deslocamentoKm, custoKm,
  //           taxaExtraPct, descontoPct, entradaPct}
  function calcular(e) {
    e = e || {};
    var maoDeObra = num(e.horas) * num(e.valorHora);
    var materiais = num(e.materiais);
    var deslocamento = num(e.deslocamentoKm) * num(e.custoKm);
    var subtotal = maoDeObra + materiais + deslocamento;
    var taxaExtra = subtotal * (num(e.taxaExtraPct) / 100);
    var base = subtotal + taxaExtra;
    var desconto = base * (Math.min(num(e.descontoPct), 100) / 100);
    var total = base - desconto;
    var entradaPct = Math.min(num(e.entradaPct), 100);
    var entrada = total * (entradaPct / 100);
    return {
      maoDeObra: round2(maoDeObra),
      materiais: round2(materiais),
      deslocamento: round2(deslocamento),
      subtotal: round2(subtotal),
      taxaExtra: round2(taxaExtra),
      desconto: round2(desconto),
      total: round2(total),
      entrada: round2(entrada),
      restante: round2(total - entrada)
    };
  }

  function formatarBRL(v) {
    return 'R$ ' + round2(num(v)).toFixed(2).replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function textoOrcamento(dados, r) {
    dados = dados || {};
    var linhas = [
      'ORÇAMENTO — ' + (dados.servico || 'Serviço'),
      dados.cliente ? 'Cliente: ' + dados.cliente : null,
      'Mão de obra: ' + formatarBRL(r.maoDeObra),
      r.materiais ? 'Materiais: ' + formatarBRL(r.materiais) : null,
      r.deslocamento ? 'Deslocamento: ' + formatarBRL(r.deslocamento) : null,
      r.taxaExtra ? 'Taxa extra: ' + formatarBRL(r.taxaExtra) : null,
      r.desconto ? 'Desconto: -' + formatarBRL(r.desconto) : null,
      'TOTAL: ' + formatarBRL(r.total),
      r.entrada ? 'Entrada: ' + formatarBRL(r.entrada) + ' | Restante na entrega: ' + formatarBRL(r.restante) : null,
      dados.prazo ? 'Prazo: ' + dados.prazo : null,
      'Validade: 7 dias. Império Digital'
    ];
    return linhas.filter(Boolean).join('\n');
  }

  var api = { calcular: calcular, formatarBRL: formatarBRL, textoOrcamento: textoOrcamento };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.CalculadoraOrcamento = api;
})(typeof window !== 'undefined' ? window : globalThis);
