# Teste — Extensão Pomodoro pt-BR (agente 35/39)

Data: 2026-12-27. Original, escrita do zero, sem código de terceiros.

## Resultado
`node test.js` → **24/24 testes passaram**. Sintaxe de `popup.js`/`background.js`
e JSON do `manifest.json` conferidos.

Cobertura: estado inicial 25:00, formatação mm:ss, tick só rodando, pausa,
foco→pausa curta, pausa→foco, 4º ciclo→pausa longa 15:00, reiniciar mantendo
ciclos, config inválida caindo no padrão, config customizada, simulação de
8 ciclos com 2 pausas longas, manifest MV3, arquivos presentes, popup pt-BR
sem link externo.

## Nota: 8/10
- Lógica 9: fases/ciclos/config validados e simulados.
- Interface 7: popup completo e salvo, mas fechar o popup pausa o timer
  (evolução: service worker com chrome.alarms) e ainda não carregada em
  navegador real nem publicada.
