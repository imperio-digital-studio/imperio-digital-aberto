"""Gabarito do Módulo 1 — Python do Zero (Império Digital)."""


def saudacao(nome):
    return f"Olá, {nome}! Bem-vindo(a) à Império Digital."


def total_compra(quantidade, preco_unitario):
    return round(quantidade * preco_unitario, 2)


def idade_ano_que_vem(idade_texto):
    return int(idade_texto) + 1


def mensagem_frete(total):
    if total >= 100:
        return "Frete grátis!"
    falta = 100 - total
    return f"Faltam R$ {falta:.2f} para frete grátis."


def troco(pago, total):
    if pago < total:
        return None
    return round(pago - total, 2)
