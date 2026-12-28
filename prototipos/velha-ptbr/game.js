// Jogo da Velha Império Digital — código original
const LINHAS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function vencedor(t){for(const l of LINHAS){const[a,b,c]=l;if(t[a]&&t[a]===t[b]&&t[a]===t[c])return t[a];}return t.every(Boolean)?'empate':null;}
function jogadas(t){return t.map((v,i)=>v?null:i).filter(v=>v!==null);}
function melhor(t,jogador){const opp=jogador==='X'?'O':'X';function minmax(tab,vez){const v=vencedor(tab);if(v===jogador)return{s:10};if(v===opp)return{s:-10};if(v==='empate')return{s:0};let best=vez===jogador?{s:-99}:{s:99};for(const i of jogadas(tab)){tab[i]=vez;const r=minmax(tab,vez==='X'?'O':'X');tab[i]='';r.i=i;if(vez===jogador?r.s>best.s:r.s<best.s)best=r;}return best;}return minmax([...t],jogador).i;}
if(typeof module!=='undefined')module.exports={vencedor,jogadas,melhor};
