// Cobrinha Império Digital — código original, conceito clássico de domínio público.
// Lógica pura separada da tela para poder testar no Node.
(function (global) {
  "use strict";
  var DIRS = { cima: {x:0,y:-1}, baixo:{x:0,y:1}, esquerda:{x:-1,y:0}, direita:{x:1,y:0} };
  var OPP = { cima:"baixo", baixo:"cima", esquerda:"direita", direita:"esquerda" };

  function criarJogo(opcoes) {
    opcoes = opcoes || {};
    var largura = opcoes.largura || 20, altura = opcoes.altura || 20;
    var rng = opcoes.rng || Math.random;
    var cobra = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    var direcao = "direita", fila = [], pontos = 0, vivo = true, venceu = false;
    var comida = null;

    function livre(x, y) {
      return !cobra.some(function (p) { return p.x === x && p.y === y; });
    }
    function sortearComida() {
      var livres = [];
      for (var y = 0; y < altura; y++) for (var x = 0; x < largura; x++)
        if (livre(x, y)) livres.push({x:x, y:y});
      if (!livres.length) { comida = null; venceu = true; vivo = false; return; }
      comida = livres[Math.floor(rng() * livres.length) % livres.length];
    }
    sortearComida();

    function mudarDirecao(d) {
      if (!DIRS[d] || !vivo) return false;
      var ultima = fila.length ? fila[fila.length - 1] : direcao;
      if (d === ultima || d === OPP[ultima]) return false;
      if (fila.length < 3) fila.push(d);
      return true;
    }

    function passo() {
      if (!vivo) return estado();
      if (fila.length) direcao = fila.shift();
      var cabeca = { x: cobra[0].x + DIRS[direcao].x, y: cobra[0].y + DIRS[direcao].y };
      if (cabeca.x < 0 || cabeca.y < 0 || cabeca.x >= largura || cabeca.y >= altura) {
        vivo = false; return estado();
      }
      var comeu = comida && cabeca.x === comida.x && cabeca.y === comida.y;
      var corpo = comeu ? cobra : cobra.slice(0, -1); // rabo sai, salvo se comeu
      if (corpo.some(function (p) { return p.x === cabeca.x && p.y === cabeca.y; })) {
        vivo = false; return estado();
      }
      cobra.unshift(cabeca);
      if (comeu) { pontos += 10; sortearComida(); } else cobra.pop();
      return estado();
    }

    function estado() {
      return {
        cobra: cobra.map(function (p) { return {x:p.x, y:p.y}; }),
        comida: comida ? {x:comida.x, y:comida.y} : null,
        direcao: direcao, pontos: pontos, vivo: vivo, venceu: venceu,
        largura: largura, altura: altura
      };
    }
    // só para teste: posiciona comida/cobra de forma determinística
    function _teste(cfg) {
      if (cfg.cobra) cobra = cfg.cobra.map(function (p) { return {x:p[0], y:p[1]}; });
      if (cfg.direcao) direcao = cfg.direcao;
      if (cfg.comida) comida = {x:cfg.comida[0], y:cfg.comida[1]};
      fila = []; vivo = true; venceu = false;
    }
    return { passo: passo, mudarDirecao: mudarDirecao, estado: estado, _teste: _teste };
  }

  var api = { criarJogo: criarJogo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.Cobrinha = api;
})(typeof window !== "undefined" ? window : globalThis);
