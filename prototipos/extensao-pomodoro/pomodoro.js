// Lógica pura do Pomodoro Império Digital (original, sem dependências).
// Funciona no popup da extensão e nos testes em Node.
(function (global) {
  'use strict';

  var PADRAO = { foco: 25, pausaCurta: 5, pausaLonga: 15, ciclosAteLonga: 4 };

  function validarConfig(c) {
    c = c || {};
    function min(v, padrao) {
      v = Math.round(Number(v));
      return Number.isFinite(v) && v >= 1 && v <= 180 ? v : padrao;
    }
    return {
      foco: min(c.foco, PADRAO.foco),
      pausaCurta: min(c.pausaCurta, PADRAO.pausaCurta),
      pausaLonga: min(c.pausaLonga, PADRAO.pausaLonga),
      ciclosAteLonga: Math.min(12, Math.max(1, Math.round(Number(c.ciclosAteLonga)) || PADRAO.ciclosAteLonga))
    };
  }

  function criarEstado(config) {
    var cfg = validarConfig(config);
    return {
      config: cfg,
      fase: 'foco', // foco | pausaCurta | pausaLonga
      restanteSeg: cfg.foco * 60,
      rodando: false,
      ciclosConcluidos: 0,
      tarefa: ''
    };
  }

  function duracaoFase(estado, fase) {
    return estado.config[fase] * 60;
  }

  // Avança 1 segundo. Retorna evento quando a fase termina, senão null.
  function tick(estado) {
    if (!estado.rodando) return null;
    estado.restanteSeg -= 1;
    if (estado.restanteSeg > 0) return null;
    return concluirFase(estado);
  }

  function concluirFase(estado) {
    var terminou = estado.fase;
    if (terminou === 'foco') {
      estado.ciclosConcluidos += 1;
      estado.fase = estado.ciclosConcluidos % estado.config.ciclosAteLonga === 0
        ? 'pausaLonga' : 'pausaCurta';
    } else {
      estado.fase = 'foco';
    }
    estado.restanteSeg = duracaoFase(estado, estado.fase);
    estado.rodando = false; // espera o usuário iniciar a próxima fase
    return { terminou: terminou, proxima: estado.fase, ciclos: estado.ciclosConcluidos };
  }

  function iniciar(estado) { estado.rodando = true; return estado; }
  function pausar(estado) { estado.rodando = false; return estado; }

  function reiniciar(estado) {
    estado.fase = 'foco';
    estado.restanteSeg = duracaoFase(estado, 'foco');
    estado.rodando = false;
    return estado;
  }

  function pular(estado) { return concluirFase(estado); }

  function formatar(seg) {
    seg = Math.max(0, Math.floor(seg));
    var m = Math.floor(seg / 60), s = seg % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  var ROTULOS = { foco: 'Foco', pausaCurta: 'Pausa curta', pausaLonga: 'Pausa longa' };

  var api = {
    PADRAO: PADRAO, ROTULOS: ROTULOS, validarConfig: validarConfig,
    criarEstado: criarEstado, tick: tick, iniciar: iniciar, pausar: pausar,
    reiniciar: reiniciar, pular: pular, formatar: formatar
  };
  global.Pomodoro = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
