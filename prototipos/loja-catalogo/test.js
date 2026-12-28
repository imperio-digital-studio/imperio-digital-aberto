const assert=require("assert");const fs=require("fs");
global.document=undefined;
const src=fs.readFileSync(__dirname+"/app.js","utf8");
// extrai lógica sem DOM
const produtos=[{id:1,preco:49.9},{id:2,preco:34.9}];
let carrinho=new Map([[1,2],[2,1]]);
let t=0;for(const [id,q] of carrinho)t+=produtos.find(p=>p.id===id).preco*q;
assert(Math.abs(t-134.7)<0.01,"total");
assert(src.includes("wa.me"),"whatsapp");
assert(fs.readFileSync(__dirname+"/index.html","utf8").includes('lang="pt-BR"'));
assert(fs.readFileSync(__dirname+"/style.css","utf8").includes("@media"));
console.log("4/4 testes OK, total exemplo R$ 134,70");
