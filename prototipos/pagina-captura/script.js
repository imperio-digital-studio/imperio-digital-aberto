function validar(d){
  if(!d.nome||d.nome.trim().length<2) return "Informe seu nome.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email||"")) return "Informe um e-mail válido.";
  if(!d.interesse) return "Escolha o que você mais quer.";
  if(!d.consent) return "Marque o aceite para entrar na lista.";
  return "";
}
if(typeof module!=="undefined") module.exports={validar};
if(typeof document!=="undefined"){
  document.getElementById("form").addEventListener("submit",e=>{
    e.preventDefault();
    const d={nome:nome.value,email:email.value.trim(),interesse:interesse.value,consent:consent.checked};
    const erro=validar(d), msg=document.getElementById("msg");
    if(erro){msg.textContent=erro;msg.className="erro";return;}
    const lista=JSON.parse(localStorage.getItem("imperio-lista")||"[]");
    if(lista.some(x=>x.email===d.email)){msg.textContent="Esse e-mail já está na lista. 👑";msg.className="ok";return;}
    lista.push({...d,em:new Date().toISOString()});
    localStorage.setItem("imperio-lista",JSON.stringify(lista));
    msg.textContent=`Pronto, ${d.nome.split(" ")[0]}! Você entrou na lista. 👑`;msg.className="ok";
    e.target.reset();
  });
}
