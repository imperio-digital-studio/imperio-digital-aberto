const {validar}=require("./script.js");
const base={nome:"Maria Silva",email:"maria@exemplo.com",interesse:"Ebooks",consent:true};
const casos=[
 [base,""],[{...base,nome:""},"nome"],[{...base,nome:"A"},"nome"],
 [{...base,email:"sem-arroba"},"e-mail"],[{...base,email:"a@b"},"e-mail"],
 [{...base,interesse:""},"Escolha"],[{...base,consent:false},"aceite"],
];
let ok=0;
for(const [d,esperado] of casos){const r=validar(d); if(esperado===""?r==="":r.includes(esperado)) ok++; else console.log("FALHOU",d,r);}
console.log(`${ok}/${casos.length} testes passaram`);
process.exit(ok===casos.length?0:1);
