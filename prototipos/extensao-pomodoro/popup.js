'use strict';
var estado = Pomodoro.criarEstado();
var timer = null;
var $ = function (id) { return document.getElementById(id); };

function desenhar() {
  $('fase').textContent = Pomodoro.ROTULOS[estado.fase];
  $('tempo').textContent = Pomodoro.formatar(estado.restanteSeg);
  $('ciclos').textContent = 'Ciclos de foco concluídos: ' + estado.ciclosConcluidos;
  $('btn-iniciar').disabled = estado.rodando;
  $('btn-pausar').disabled = !estado.rodando;
  document.title = Pomodoro.formatar(estado.restanteSeg) + ' · ' + Pomodoro.ROTULOS[estado.fase];
}

function salvar() {
  estado.tarefa = $('tarefa').value.trim();
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.set({ pomodoro: estado });
  } else {
    localStorage.setItem('pomodoro', JSON.stringify(estado));
  }
}

function avisar(evento) {
  var texto = evento.terminou === 'foco'
    ? 'Foco concluído! Hora da ' + Pomodoro.ROTULOS[evento.proxima].toLowerCase() + '.'
    : 'Pausa acabou. Bora focar de novo?';
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.sendMessage({ tipo: 'fase-concluida', texto: texto });
  }
}

function pararTimer() { if (timer) { clearInterval(timer); timer = null; } }

$('btn-iniciar').addEventListener('click', function () {
  Pomodoro.iniciar(estado); salvar(); desenhar();
  pararTimer();
  timer = setInterval(function () {
    var evento = Pomodoro.tick(estado);
    if (evento) { pararTimer(); avisar(evento); salvar(); }
    desenhar();
  }, 1000);
});
$('btn-pausar').addEventListener('click', function () {
  Pomodoro.pausar(estado); pararTimer(); salvar(); desenhar();
});
$('btn-pular').addEventListener('click', function () {
  pararTimer(); avisar(Pomodoro.pular(estado)); salvar(); desenhar();
});
$('btn-reiniciar').addEventListener('click', function () {
  pararTimer(); Pomodoro.reiniciar(estado); salvar(); desenhar();
});
$('btn-salvar').addEventListener('click', function () {
  pararTimer();
  estado = Pomodoro.criarEstado({
    foco: $('cfg-foco').value, pausaCurta: $('cfg-curta').value,
    pausaLonga: $('cfg-longa').value
  });
  salvar(); desenhar();
});
$('tarefa').addEventListener('change', salvar);

// Restaura estado salvo (nunca retoma rodando sozinho ao abrir o popup).
function restaurar(salvo) {
  if (salvo && salvo.config) {
    estado = Object.assign(Pomodoro.criarEstado(salvo.config), salvo, { rodando: false });
    $('tarefa').value = estado.tarefa || '';
    $('cfg-foco').value = estado.config.foco;
    $('cfg-curta').value = estado.config.pausaCurta;
    $('cfg-longa').value = estado.config.pausaLonga;
  }
  desenhar();
}
if (typeof chrome !== 'undefined' && chrome.storage) {
  chrome.storage.local.get('pomodoro', function (r) { restaurar(r && r.pomodoro); });
} else {
  try { restaurar(JSON.parse(localStorage.getItem('pomodoro'))); }
  catch (e) { desenhar(); }
}
