'use strict';
const assert = require('assert');
const { calcular, formatarBRL, textoOrcamento } = require('./calc.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// Caso base: 8h x R$50 = 400
let r = calcular({ horas: 8, valorHora: 50 });
ok(r.maoDeObra === 400 && r.total === 400, 'base');
// Materiais + deslocamento: 400 + 120 + 20km*1,5=30 => 550
r = calcular({ horas: 8, valorHora: 50, materiais: 120, deslocamentoKm: 20, custoKm: 1.5 });
ok(r.deslocamento === 30 && r.subtotal === 550 && r.total === 550, 'materiais/deslocamento');
// Taxa extra 10% sobre 550 = 55 => 605; desconto 10% sobre 605 = 60,50 => 544,50
r = calcular({ horas: 8, valorHora: 50, materiais: 120, deslocamentoKm: 20, custoKm: 1.5, taxaExtraPct: 10, descontoPct: 10 });
ok(r.taxaExtra === 55 && r.desconto === 60.5 && r.total === 544.5, 'taxa/desconto');
// Entrada 50% de 544,50 = 272,25 / restante igual
r = calcular({ horas: 8, valorHora: 50, materiais: 120, deslocamentoKm: 20, custoKm: 1.5, taxaExtraPct: 10, descontoPct: 10, entradaPct: 50 });
ok(r.entrada === 272.25 && r.restante === 272.25, 'entrada');
// Entrada 100% e desconto >100 travado
r = calcular({ horas: 2, valorHora: 100, entradaPct: 150 });
ok(r.entrada === 200 && r.restante === 0, 'entrada teto');
r = calcular({ horas: 2, valorHora: 100, descontoPct: 200 });
ok(r.total === 0, 'desconto teto');
// Vazio/negativo/texto viram zero, sem NaN
r = calcular({ horas: -5, valorHora: 'abc', materiais: '' });
ok(r.total === 0 && isFinite(r.total), 'inválidos');
r = calcular();
ok(r.total === 0, 'sem entrada');
// Vírgula decimal
r = calcular({ horas: '2,5', valorHora: '40' });
ok(r.total === 100, 'vírgula');
// Formatação BRL
ok(formatarBRL(1234.5) === 'R$ 1.234,50', 'formatar milhar');
ok(formatarBRL(0) === 'R$ 0,00', 'formatar zero');
// Texto do orçamento
const t = textoOrcamento({ servico: 'Pintura', cliente: 'Maria', prazo: '3 dias' },
  calcular({ horas: 8, valorHora: 50, entradaPct: 50 }));
ok(t.includes('ORÇAMENTO — Pintura') && t.includes('TOTAL: R$ 400,00') && t.includes('Entrada: R$ 200,00'), 'texto');

console.log(n + '/' + n + ' testes passaram');
