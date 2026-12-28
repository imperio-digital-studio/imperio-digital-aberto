const{vencedor,melhor}=require('./game.js');let ok=0,total=0;
function t(nome,cond){total++;if(cond)ok++;else console.log('FALHOU',nome);}
t('linha X',vencedor(['X','X','X','','','','','',''])==='X');
t('coluna O',vencedor(['O','','','O','','','O','',''])==='O');
t('diagonal',vencedor(['X','','','','X','','','','X'])==='X');
t('empate',vencedor(['X','O','X','X','O','O','O','X','X'])==='empate');
t('em jogo',vencedor(['X','','','','O','','','',''])===null);
t('vence agora',melhor(['O','O','','X','X','','','',''],'O')===2);
t('bloqueia',melhor(['X','X','','O','','','','',''],'O')===2);
// IA nunca perde: simula todas respostas do X
let perdas=0,partidas=0;
function sim(tab){const v=vencedor(tab);if(v){partidas++;if(v==='X')perdas++;return;}for(let i=0;i<9;i++){if(tab[i])continue;const n=[...tab];n[i]='X';if(vencedor(n)){partidas++;if(vencedor(n)==='X')perdas++;continue;}n[melhor(n,'O')]='O';sim(n);}}
sim(Array(9).fill(''));
t('IA nunca perde ('+partidas+' partidas)',perdas===0);
console.log(ok+'/'+total+' testes OK');
