// Jogo da Memória — Império Digital (original, pt-BR, sem propaganda)
'use strict';
const SIMBOLOS = ['🍎','🚀','🎸','🌻','🐢','⚽','🎲','🍕'];
function embaralhar(arr, rng = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function criarJogo(simbolos = SIMBOLOS, rng = Math.random) {
  const cartas = embaralhar(simbolos.concat(simbolos), rng)
    .map((s, id) => ({ id, simbolo: s, virada: false, achada: false }));
  return { cartas, abertas: [], jogadas: 0, pares: 0, totalPares: simbolos.length, travado: false };
}
function virar(jogo, id) {
  const carta = jogo.cartas[id];
  if (!carta || jogo.travado || carta.virada || carta.achada) return { ok: false, motivo: 'invalida' };
  carta.virada = true;
  jogo.abertas.push(carta);
  if (jogo.abertas.length < 2) return { ok: true, resultado: 'aberta' };
  jogo.jogadas++;
  const [a, b] = jogo.abertas;
  jogo.abertas = [];
  if (a.simbolo === b.simbolo) {
    a.achada = b.achada = true;
    jogo.pares++;
    return { ok: true, resultado: jogo.pares === jogo.totalPares ? 'vitoria' : 'par' };
  }
  jogo.travado = true;
  return { ok: true, resultado: 'errou', fechar: [a.id, b.id] };
}
function fecharErradas(jogo, ids) {
  ids.forEach(id => { jogo.cartas[id].virada = false; });
  jogo.travado = false;
}
if (typeof module !== 'undefined') module.exports = { SIMBOLOS, embaralhar, criarJogo, virar, fecharErradas };
if (typeof document !== 'undefined') {
  let jogo;
  const grade = document.getElementById('grade');
  const status = document.getElementById('status');
  function desenhar() {
    grade.innerHTML = '';
    jogo.cartas.forEach(c => {
      const b = document.createElement('button');
      b.className = 'carta' + (c.achada ? ' achada' : '');
      b.textContent = (c.virada || c.achada) ? c.simbolo : '?';
      b.setAttribute('aria-label', (c.virada || c.achada) ? c.simbolo : 'carta fechada');
      b.onclick = () => {
        const r = virar(jogo, c.id);
        if (!r.ok) return;
        desenhar();
        if (r.resultado === 'errou') setTimeout(() => { fecharErradas(jogo, r.fechar); desenhar(); }, 700);
        status.textContent = r.resultado === 'vitoria'
          ? `Você venceu em ${jogo.jogadas} jogadas! 🎉`
          : `Pares: ${jogo.pares}/${jogo.totalPares} · Jogadas: ${jogo.jogadas}`;
      };
      grade.appendChild(b);
    });
  }
  function novo() { jogo = criarJogo(); status.textContent = 'Ache os 8 pares!'; desenhar(); }
  document.getElementById('novo').onclick = novo;
  novo();
}
