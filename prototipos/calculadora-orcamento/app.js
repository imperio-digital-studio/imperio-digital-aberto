'use strict';
var ids = ['servico','cliente','horas','valorHora','materiais','deslocamentoKm','custoKm','taxaExtraPct','descontoPct','entradaPct','prazo'];
function ler() { var o = {}; ids.forEach(function (id) { o[id] = document.getElementById(id).value; }); return o; }
function atualizar() {
  var d = ler(), r = CalculadoraOrcamento.calcular(d), f = CalculadoraOrcamento.formatarBRL;
  document.getElementById('resultado').innerHTML =
    'Mão de obra: ' + f(r.maoDeObra) + '\nMateriais: ' + f(r.materiais) +
    '\nDeslocamento: ' + f(r.deslocamento) +
    (r.taxaExtra ? '\nTaxa extra: ' + f(r.taxaExtra) : '') +
    (r.desconto ? '\nDesconto: -' + f(r.desconto) : '') +
    '\n<strong>Total: ' + f(r.total) + '</strong>' +
    (r.entrada ? '\nEntrada: ' + f(r.entrada) + ' · Restante: ' + f(r.restante) : '');
  return { dados: d, resultado: r };
}
ids.forEach(function (id) { document.getElementById(id).addEventListener('input', atualizar); });
document.getElementById('copiar').addEventListener('click', function () {
  var a = atualizar();
  var texto = CalculadoraOrcamento.textoOrcamento(a.dados, a.resultado);
  function ok() { document.getElementById('aviso').textContent = 'Orçamento copiado. Cole no WhatsApp do cliente.'; }
  if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok);
  else { var t = document.createElement('textarea'); t.value = texto; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); ok(); }
});
atualizar();
