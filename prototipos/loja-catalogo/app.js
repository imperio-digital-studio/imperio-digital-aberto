const produtos=[
 {id:1,nome:"Camiseta básica",preco:49.9,desc:"Algodão, P ao GG"},
 {id:2,nome:"Caneca personalizada",preco:34.9,desc:"325 ml, arte à escolha"},
 {id:3,nome:"Kit presente",preco:89.9,desc:"Caixa, cartão e brinde"},
 {id:4,nome:"Ecobag",preco:29.9,desc:"Tecido reforçado"}];
const carrinho=new Map();
const fmt=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function total(){let t=0;for(const [id,q] of carrinho)t+=produtos.find(p=>p.id===id).preco*q;return t}
function render(filtro=""){
 document.querySelector("#produtos").innerHTML=produtos
  .filter(p=>p.nome.toLowerCase().includes(filtro.toLowerCase()))
  .map(p=>`<article class="card"><h3>${p.nome}</h3><p>${p.desc}</p><p class="preco">${fmt(p.preco)}</p><button onclick="add(${p.id})">Adicionar</button></article>`).join("")||"<p>Nenhum produto encontrado.</p>";
 const itens=[...carrinho].map(([id,q])=>{const p=produtos.find(x=>x.id===id);return `${q}x ${p.nome} — ${fmt(p.preco*q)}`});
 document.querySelector("#carrinho").innerHTML=itens.map(i=>`<li>${i}</li>`).join("")||"<li>Carrinho vazio.</li>";
 document.querySelector("#total").textContent=fmt(total());
 const texto=encodeURIComponent("Olá! Quero pedir:\n"+itens.join("\n")+"\nTotal: "+fmt(total()));
 document.querySelector("#whats").href="https://wa.me/5511999999999?text="+texto;
}
function add(id){carrinho.set(id,(carrinho.get(id)||0)+1);render(document.querySelector("#busca").value)}
if(typeof document!=="undefined"){document.querySelector("#busca").addEventListener("input",e=>render(e.target.value));render()}
if(typeof module!=="undefined")module.exports={produtos,carrinho,total,fmt};
