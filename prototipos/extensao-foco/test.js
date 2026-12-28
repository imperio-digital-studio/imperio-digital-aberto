const assert = require('assert'), fs = require('fs'), path = require('path');
const L = require('./logic.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
// manifest
const m = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));
ok(m.manifest_version === 3, 'MV3'); ok(m.name.includes('Império'), 'nome pt-BR');
ok(m.action.default_popup === 'popup.html', 'popup');
ok(!m.host_permissions.length, 'sem host amplo'); ok(m.permissions.includes('activeTab'), 'activeTab mínima');
for (const f of ['popup.html', 'popup.css', 'popup.js', 'logic.js']) ok(fs.existsSync(path.join(__dirname, f)), f);
// lógica
ok(L.normalizar().fonte === 18, 'padrão fonte');
ok(L.normalizar({ fonte: 99 }).fonte === 28, 'teto fonte');
ok(L.normalizar({ fonte: 1 }).fonte === 14, 'piso fonte');
ok(L.normalizar({ tema: 'x' }).tema === 'claro', 'tema inválido');
ok(L.alternar({}, 'foco').foco === true, 'liga foco');
ok(L.alternar({ foco: true }, 'foco').foco === false, 'desliga foco');
ok(L.cssFoco({}) === '', 'sem css desligado');
ok(L.cssFoco({ foco: true }).includes('display:none'), 'css foco');
ok(L.cssFoco({ leitura: true, fonte: 20 }).includes('font-size:20px'), 'css leitura fonte');
ok(L.cssFoco({ leitura: true, tema: 'escuro' }).includes('#16181d'), 'tema escuro');
console.log(`OK ${n}/${n} testes`);
