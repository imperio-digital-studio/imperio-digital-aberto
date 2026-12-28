// Lógica pura (testável em Node e no navegador) — original Império Digital
(function (root) {
  const DEFAULTS = { foco: false, leitura: false, fonte: 18, largura: 720, tema: 'claro' };
  function normalizar(cfg) {
    const c = Object.assign({}, DEFAULTS, cfg || {});
    c.foco = !!c.foco; c.leitura = !!c.leitura;
    c.fonte = Math.min(28, Math.max(14, Number(c.fonte) || DEFAULTS.fonte));
    c.largura = Math.min(960, Math.max(520, Number(c.largura) || DEFAULTS.largura));
    if (!['claro', 'escuro', 'sepia'].includes(c.tema)) c.tema = 'claro';
    return c;
  }
  function alternar(cfg, chave) {
    const c = normalizar(cfg);
    if (chave === 'foco' || chave === 'leitura') c[chave] = !c[chave];
    return c;
  }
  // Seletores genéricos de distração (sem mirar site específico)
  const DISTRACOES = ['aside', '[role="complementary"]', '.sidebar', '.ads', '.advertisement', '[class*="cookie"]', '[class*="popup"]', '[class*="newsletter"]'];
  function cssFoco(cfg) {
    const c = normalizar(cfg); let css = '';
    if (c.foco) css += DISTRACOES.join(',') + '{display:none!important}';
    if (c.leitura) {
      const bg = c.tema === 'escuro' ? '#16181d' : c.tema === 'sepia' ? '#f4ecd8' : '#ffffff';
      const fg = c.tema === 'escuro' ? '#e8e8e8' : '#1c1c1c';
      css += `body{background:${bg}!important;color:${fg}!important}` +
        `article,main,.post,.content{max-width:${c.largura}px!important;margin:0 auto!important;font-size:${c.fonte}px!important;line-height:1.7!important;font-family:Georgia,serif!important}`;
    }
    return css;
  }
  const api = { DEFAULTS, normalizar, alternar, cssFoco, DISTRACOES };
  if (typeof module !== 'undefined') module.exports = api;
  root.FocoLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
