# Gerador QR WhatsApp — Império Digital

Original pt-BR, sem cadastro e sem rede. Para pequeno negócio imprimir
QR no balcão/cardápio/vitrine: cliente aponta a câmera e já cai na
conversa com mensagem pronta.

- `index.html` — monta e copia o link wa.me no navegador (nada sai do aparelho).
- `gerar_qr.py` — gera o QR em PNG: `python3 gerar_qr.py "(11) 98765-4321" "Olá! Quero um orçamento."`
  Requer biblioteca `qrcode` (BSD): `pip install qrcode[pil]`. Lógica de
  telefone/link é original; só a renderização do QR usa a biblioteca.
- Aceita telefone formatado, com/sem +55, fixo ou celular; rejeita inválido.
