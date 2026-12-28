# Teste — Cobrinha pt-BR (27/12/2026)

`node test.js` → **12/12 testes passaram**:

- início viva/3 segmentos/0 pontos; comida fora da cobra
- anda sem crescer; come → cresce, +10, nova comida fora da cobra
- recusa reverso direto; aceita e executa virada
- morte na parede e no próprio corpo; entrar onde o rabo estava vive
- 100 partidas simuladas (IA simples, até 2.000 passos): sem travar/erro,
  261 comidas no total, morte em 100/100 (esperado: IA gulosa se encurrala)

**Nota 8/10** — lógica 9, tela 7: sem animação suave/níveis e ainda não
testado em navegador real (só lógica no Node). Não publicado.
