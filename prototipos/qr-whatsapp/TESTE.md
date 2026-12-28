# Teste — 27/12/2026

`teste.py` (venv com qrcode+cv2): **12/12 passaram**
- Normalização: formatado, sem DDI, +55, fixo 8 dígitos
- Link sem mensagem e com acento codificado (Olá/Orçamento)
- Rejeita: curto, celular sem 9, vazio, letras
- PNG gerado (971 bytes) e **decodificado de volta com cv2 = link exato**

Nota: 8/10. Falta QR direto na página web (hoje PNG via Python) e
personalização (logo/cor do negócio no QR).
