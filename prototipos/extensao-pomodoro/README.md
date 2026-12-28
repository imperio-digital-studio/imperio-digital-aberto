# Pomodoro Império Digital — extensão pt-BR (protótipo)

Extensão de navegador original, escrita do zero: timer Pomodoro em português,
sem conta, sem propaganda e sem enviar dados para fora.

## Funções
- Foco 25 min, pausa curta 5 min, pausa longa 15 min a cada 4 ciclos (tempos editáveis).
- Iniciar, pausar, pular e reiniciar; campo de tarefa; contador de ciclos.
- Estado salvo no navegador (`chrome.storage.local`); notificação ao fim de cada fase.
- Manifest V3 (Chrome/Edge/Brave e navegadores Chromium).

## Como testar no navegador
1. Abra `chrome://extensions` e ative o **Modo do desenvolvedor**.
2. **Carregar sem compactação** e selecione esta pasta.
3. Clique no ícone da extensão e use o timer.

## Arquivos
- `manifest.json` — Manifest V3, permissões mínimas (alarms, notifications, storage).
- `pomodoro.js` — lógica pura testável (fases, ciclos, formatação).
- `popup.html` / `popup.css` / `popup.js` — interface pt-BR.
- `background.js` — notificação de fim de fase.
- `test.js` — testes automatizados: `node test.js`.

## Limites conhecidos
- Se fechar o popup, o timer pausa (estado fica salvo; não retoma sozinho).
  Evolução: rodar no service worker com `chrome.alarms`.
- Ícone simples gerado localmente; trocar por arte final antes de publicar.
