'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const P = require('./pomodoro.js');
let n = 0;
function ok(cond, nome) { assert.ok(cond, nome); n++; console.log('ok -', nome); }

// estado inicial
let e = P.criarEstado();
ok(e.fase === 'foco' && e.restanteSeg === 1500 && !e.rodando, 'inicial 25:00 foco parado');
ok(P.formatar(1500) === '25:00' && P.formatar(61) === '01:01' && P.formatar(0) === '00:00', 'formatar mm:ss');
ok(P.formatar(-5) === '00:00', 'formatar negativo trava em 00:00');

// tick só rodando
ok(P.tick(e) === null && e.restanteSeg === 1500, 'tick parado não anda');
P.iniciar(e); P.tick(e);
ok(e.restanteSeg === 1499, 'tick rodando -1s');
P.pausar(e); P.tick(e);
ok(e.restanteSeg === 1499, 'pausado não anda');

// fim do foco -> pausa curta, ciclo conta, para esperando usuário
e.restanteSeg = 1; P.iniciar(e);
let ev = P.tick(e);
ok(ev.terminou === 'foco' && ev.proxima === 'pausaCurta' && e.ciclosConcluidos === 1, 'foco -> pausa curta');
ok(e.restanteSeg === 300 && !e.rodando, 'pausa curta 5:00 parada');

// fim da pausa -> foco
e.restanteSeg = 1; P.iniciar(e); ev = P.tick(e);
ok(ev.proxima === 'foco' && e.restanteSeg === 1500, 'pausa -> foco 25:00');

// 4º ciclo -> pausa longa
e.ciclosConcluidos = 3; ev = P.pular(e);
ok(ev.proxima === 'pausaLonga' && e.restanteSeg === 900, '4o ciclo -> pausa longa 15:00');

// reiniciar volta ao foco sem zerar ciclos
P.reiniciar(e);
ok(e.fase === 'foco' && e.restanteSeg === 1500 && e.ciclosConcluidos === 4, 'reiniciar mantém ciclos');

// config inválida cai no padrão / limites
let c = P.validarConfig({ foco: 0, pausaCurta: 'abc', pausaLonga: 999, ciclosAteLonga: 0 });
ok(c.foco === 25 && c.pausaCurta === 5 && c.pausaLonga === 15 && c.ciclosAteLonga === 4, 'config inválida -> padrão');
let e2 = P.criarEstado({ foco: 50, pausaCurta: 10, pausaLonga: 30, ciclosAteLonga: 2 });
ok(e2.restanteSeg === 3000, 'config customizada 50min');

// simulação: 8 focos completos = 2 pausas longas no caminho
let s = P.criarEstado({ foco: 1, pausaCurta: 1, pausaLonga: 1 });
let longas = 0, guard = 0;
while (s.ciclosConcluidos < 8 && guard++ < 10000) {
  P.iniciar(s);
  const evento = P.tick(s);
  if (evento && evento.proxima === 'pausaLonga') longas++;
}
ok(s.ciclosConcluidos === 8 && longas === 2, 'simulação 8 ciclos, 2 pausas longas');

// manifest MV3 válido e arquivos referenciados existem
const m = JSON.parse(fs.readFileSync(__dirname + '/manifest.json', 'utf8'));
ok(m.manifest_version === 3 && m.action.default_popup === 'popup.html', 'manifest MV3 popup');
for (const f of ['popup.html', 'popup.css', 'popup.js', 'pomodoro.js', 'background.js', 'icone.png', '_locales/pt_BR/messages.json']) {
  ok(fs.existsSync(__dirname + '/' + f), 'existe ' + f);
}
const html = fs.readFileSync(__dirname + '/popup.html', 'utf8');
ok(html.includes('lang="pt-BR"') && html.includes('Iniciar') && html.includes('Pausar'), 'popup pt-BR com botões');
ok(!/https?:\/\//.test(html), 'sem link externo/propaganda no popup');

console.log('\n' + n + '/' + n + ' testes passaram');
