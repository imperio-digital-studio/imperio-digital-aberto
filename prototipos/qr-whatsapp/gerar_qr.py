#!/usr/bin/env python3
"""Gerador QR WhatsApp — Império Digital (original, pt-BR).

Monta link wa.me a partir de telefone brasileiro + mensagem pronta e
gera o QR Code em PNG para imprimir (balcão, cardápio, vitrine).
Renderização do QR usa a biblioteca `qrcode` (BSD); toda a lógica
de telefone/link é original deste protótipo. Sem rede, sem cadastro.
Uso: python3 gerar_qr.py "(11) 98765-4321" "Olá! Quero um orçamento." [saida.png]
"""
import re
import sys
from urllib.parse import quote


def normalizar_telefone(bruto: str) -> str:
    """Retorna só dígitos com DDI 55. Aceita (11) 98765-4321, 11987654321, +55..."""
    digitos = re.sub(r"\D", "", bruto or "")
    if digitos.startswith("0"):  # 0 + DDD
        digitos = digitos[1:]
    if len(digitos) in (10, 11):  # DDD + número, sem DDI
        digitos = "55" + digitos
    if len(digitos) not in (12, 13) or not digitos.startswith("55"):
        raise ValueError("Telefone inválido: informe DDD + número (ex.: 11 98765-4321).")
    ddd = digitos[2:4]
    if ddd[0] == "0":
        raise ValueError("DDD inválido.")
    numero = digitos[4:]
    if len(numero) == 9 and not numero.startswith("9"):
        raise ValueError("Celular de 9 dígitos deve começar com 9.")
    return digitos


def montar_link(telefone: str, mensagem: str = "") -> str:
    numero = normalizar_telefone(telefone)
    link = f"https://wa.me/{numero}"
    mensagem = (mensagem or "").strip()
    if mensagem:
        link += "?text=" + quote(mensagem)
    return link


def gerar_png(link: str, caminho: str) -> str:
    try:
        import qrcode
    except ImportError as exc:
        raise RuntimeError("Instale a biblioteca qrcode: pip install qrcode[pil]") from exc
    img = qrcode.make(link)
    img.save(caminho)
    return caminho


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        raise SystemExit(2)
    tel = sys.argv[1]
    msg = sys.argv[2] if len(sys.argv) > 2 else ""
    saida = sys.argv[3] if len(sys.argv) > 3 else "qr-whatsapp.png"
    url = montar_link(tel, msg)
    gerar_png(url, saida)
    print(f"Link: {url}")
    print(f"QR salvo em: {saida}")
