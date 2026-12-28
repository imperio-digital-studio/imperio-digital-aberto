'use strict';
// Service worker: só mostra a notificação quando uma fase termina.
chrome.runtime.onMessage.addListener(function (msg) {
  if (msg && msg.tipo === 'fase-concluida') {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icone.png',
      title: 'Pomodoro Império Digital',
      message: String(msg.texto || 'Fase concluída.')
    });
  }
});
