let cfg = FocoLogic.normalizar();
async function aplicar() {
  document.getElementById('foco').textContent = 'Modo foco: ' + (cfg.foco ? 'ligado' : 'desligado');
  document.getElementById('leitura').textContent = 'Modo leitura: ' + (cfg.leitura ? 'ligado' : 'desligado');
  if (typeof chrome === 'undefined' || !chrome.tabs) return;
  await chrome.storage.local.set({ cfg });
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;
  await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: (css) => {
    let s = document.getElementById('foco-imperio');
    if (!s) { s = document.createElement('style'); s.id = 'foco-imperio'; document.head.appendChild(s); }
    s.textContent = css;
  }, args: [FocoLogic.cssFoco(cfg)] });
}
document.getElementById('foco').onclick = () => { cfg = FocoLogic.alternar(cfg, 'foco'); aplicar(); };
document.getElementById('leitura').onclick = () => { cfg = FocoLogic.alternar(cfg, 'leitura'); aplicar(); };
document.getElementById('fonte').oninput = (e) => { cfg.fonte = Number(e.target.value); cfg.leitura = true; aplicar(); };
document.getElementById('tema').onchange = (e) => { cfg.tema = e.target.value; cfg.leitura = true; aplicar(); };
if (typeof chrome !== 'undefined' && chrome.storage) chrome.storage.local.get('cfg').then(r => { cfg = FocoLogic.normalizar(r.cfg); aplicar(); });
