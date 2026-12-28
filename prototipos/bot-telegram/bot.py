"""Império Digital — bot Telegram de atendimento (protótipo original, pt-BR).
Lógica pura, sem dependência externa e sem chave real.
Para ligar ao Telegram de verdade, plugar `responder()` num cliente
(ex.: grammY/Telegraf MIT) usando token do BotFather via variável de ambiente.
"""
from dataclasses import dataclass, field

NEGOCIO = {
    "nome": "Loja Exemplo — Império Digital",
    "horarios": "Seg a Sex 9h–18h · Sáb 9h–13h · Dom fechado",
    "endereco": "Rua Exemplo, 123 — Centro",
    "cardapio": [
        ("Produto A", 1990),
        ("Produto B", 2990),
        ("Serviço C", 4990),
    ],
}

def moeda(centavos: int) -> str:
    return f"R$ {centavos/100:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")

@dataclass
class Sessao:
    carrinho: list[int] = field(default_factory=list)  # índices do cardápio

SESSOES: dict[int, Sessao] = {}

def sessao(chat_id: int) -> Sessao:
    return SESSOES.setdefault(chat_id, Sessao())

def menu() -> str:
    return ("Olá! 👋 Bem-vindo(a) à " + NEGOCIO["nome"] + "\n\n"
            "Escolha uma opção:\n"
            "1️⃣ Ver cardápio\n2️⃣ Horários e endereço\n"
            "3️⃣ Fazer pedido\n4️⃣ Falar com atendente\n\n"
            "Digite o número ou /menu a qualquer momento.")

def cardapio() -> str:
    linhas = ["📋 Cardápio:"]
    for i, (nome, preco) in enumerate(NEGOCIO["cardapio"], 1):
        linhas.append(f"{i}. {nome} — {moeda(preco)}")
    linhas.append("\nPara pedir, digite: pedir 1 (ou vários: pedir 1 2)")
    return "\n".join(linhas)

def responder(chat_id: int, texto: str) -> str:
    t = (texto or "").strip().lower()
    s = sessao(chat_id)
    if t in ("/start", "/menu", "menu", "oi", "olá", "ola", ""):
        return menu()
    if t in ("1", "cardápio", "cardapio", "/cardapio"):
        return cardapio()
    if t in ("2", "horários", "horarios", "/horarios"):
        return f"🕘 {NEGOCIO['horarios']}\n📍 {NEGOCIO['endereco']}"
    if t in ("3", "pedido", "/pedido"):
        return cardapio()
    if t in ("4", "atendente", "/atendente"):
        return "👤 Já chamei um atendente. Aguarde um instante, por favor."
    if t.startswith("pedir"):
        itens = []
        for parte in t.replace("pedir", "").split():
            if parte.isdigit() and 1 <= int(parte) <= len(NEGOCIO["cardapio"]):
                itens.append(int(parte) - 1)
        if not itens:
            return "Não entendi o item. " + cardapio()
        s.carrinho.extend(itens)
        total = sum(NEGOCIO["cardapio"][i][1] for i in s.carrinho)
        nomes = ", ".join(NEGOCIO["cardapio"][i][0] for i in s.carrinho)
        return (f"✅ Adicionado! Seu pedido: {nomes}\nTotal: {moeda(total)}\n"
                "Digite *confirmar* para fechar ou *cancelar* para limpar.")
    if t == "confirmar":
        if not s.carrinho:
            return "Seu pedido está vazio. Digite 1 para ver o cardápio."
        total = sum(NEGOCIO["cardapio"][i][1] for i in s.carrinho)
        s.carrinho.clear()
        return f"🎉 Pedido confirmado! Total {moeda(total)}. Obrigado pela preferência!"
    if t == "cancelar":
        s.carrinho.clear()
        return "Pedido cancelado. Digite /menu para recomeçar."
    return "Não entendi 🤔\n\n" + menu()

if __name__ == "__main__":
    # Demo local, sem rede e sem token.
    for msg in ["/start", "1", "2", "pedir 1 3", "confirmar"]:
        print(">", msg); print(responder(1, msg)); print()
