// Forca pt-BR — Império Digital. Código original, sem propaganda.
const PALAVRAS = [
  { palavra: "BANANA", dica: "Fruta amarela" },
  { palavra: "FUTEBOL", dica: "Esporte com bola no pé" },
  { palavra: "ESCOLA", dica: "Lugar de aprender" },
  { palavra: "PRAIA", dica: "Areia e mar" },
  { palavra: "CHUVA", dica: "Cai do céu e molha" },
  { palavra: "LIVRO", dica: "Tem páginas para ler" },
  { palavra: "CACHORRO", dica: "Melhor amigo do homem" },
  { palavra: "MONTANHA", dica: "Bem alta, de pedra" },
  { palavra: "BRASIL", dica: "Nosso país" },
  { palavra: "FOGUETE", dica: "Vai para o espaço" },
];

function normalizar(s) {
  return String(s).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function criarJogo(item, maxErros = 6) {
  const palavra = normalizar(item.palavra);
  const tentadas = new Set();
  let erros = 0;
  return {
    dica: item.dica,
    maxErros,
    get erros() { return erros; },
    get tentadas() { return [...tentadas]; },
    exibicao() {
      return [...palavra].map(c => (c === " " || tentadas.has(c) ? c : "_")).join(" ");
    },
    status() {
      if ([...palavra].every(c => c === " " || tentadas.has(c))) return "venceu";
      if (erros >= maxErros) return "perdeu";
      return "jogando";
    },
    chutar(letra) {
      const l = normalizar(letra).trim();
      if (!/^[A-Z]$/.test(l)) return { ok: false, motivo: "letra-invalida" };
      if (this.status() !== "jogando") return { ok: false, motivo: "jogo-encerrado" };
      if (tentadas.has(l)) return { ok: false, motivo: "ja-tentada" };
      tentadas.add(l);
      const acertou = palavra.includes(l);
      if (!acertou) erros++;
      return { ok: true, acertou, status: this.status(), erros };
    },
    revelar() { return palavra; },
  };
}

function sortear(rng = Math.random) {
  return PALAVRAS[Math.floor(rng() * PALAVRAS.length)];
}

if (typeof module !== "undefined") module.exports = { PALAVRAS, normalizar, criarJogo, sortear };
