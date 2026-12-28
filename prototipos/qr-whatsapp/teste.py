#!/usr/bin/env python3
"""Testes do gerador QR WhatsApp. Rode com o venv que tem qrcode+cv2."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerar_qr import montar_link, normalizar_telefone, gerar_png

casos = []
def confere(nome, obtido, esperado):
    casos.append((nome, obtido == esperado, obtido, esperado))

confere("formatado", normalizar_telefone("(11) 98765-4321"), "5511987654321")
confere("sem DDI", normalizar_telefone("11987654321"), "5511987654321")
confere("com +55", normalizar_telefone("+55 11 98765-4321"), "5511987654321")
confere("fixo 8 dígitos", normalizar_telefone("(11) 3456-7890"), "551134567890")
confere("link sem msg", montar_link("11 98765-4321"), "https://wa.me/5511987654321")
confere("link com acento", montar_link("11 98765-4321", "Olá! Orçamento?"),
        "https://wa.me/5511987654321?text=Ol%C3%A1%21%20Or%C3%A7amento%3F")
for invalido in ["123", "11 88765-4321", "", "abcdefghij"]:
    try:
        normalizar_telefone(invalido)
        confere(f"rejeita {invalido!r}", "aceitou", "rejeitou")
    except ValueError:
        confere(f"rejeita {invalido!r}", "rejeitou", "rejeitou")

# QR real: gera PNG e decodifica de volta
link = montar_link("(11) 98765-4321", "Olá! Quero um orçamento.")
png = os.path.join(os.path.dirname(os.path.abspath(__file__)), "exemplo.png")
gerar_png(link, png)
confere("PNG existe", os.path.getsize(png) > 500, True)
try:
    import cv2
    dados, _, _ = cv2.QRCodeDetector().detectAndDecode(cv2.imread(png))
    confere("QR decodifica p/ link", dados, link)
except ImportError:
    print("(cv2 ausente: decodificação pulada)")

falhas = [c for c in casos if not c[1]]
for nome, ok, obtido, esperado in casos:
    print(("OK  " if ok else "FALHA"), nome, "" if ok else f"obtido={obtido!r} esperado={esperado!r}")
print(f"\n{len(casos)-len(falhas)}/{len(casos)} passaram")
raise SystemExit(1 if falhas else 0)
