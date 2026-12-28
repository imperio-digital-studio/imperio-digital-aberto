"""Bot Telegram delivery pizzaria — Império Digital (original, pt-BR).
Só biblioteca padrão, sem chave/rede: lógica de atendimento testável.
Para ligar ao Telegram real: trocar responder() por polling da Bot API oficial.
"""
from dataclasses import dataclass, field

CARDAPIO = {
    1: ("Pizza Marguerita média", 39.90),
    2: ("Pizza Calabresa média", 44.90),
    3: ("Pizza Portuguesa média", 47.90),
    4: ("Pizza Frango c/ Catupiry média", 49.90),
    5: ("Refrigerante 2L", 12.00),
    6: ("Borda recheada", 9.90),
}
TAXA_ENTREGA = 6.00
HORARIO = "Ter a dom, 18h às 23h"
ENDERECO = "Rua Exemplo, 123 — Centro"

def moeda(v): return f"R$ {v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")

@dataclass
class Pedido:
    itens: list = field(default_factory=list)
    endereco: str = ""
    pagamento: str = ""
    confirmado: bool = False
    def total(self):
        return sum(CARDAPIO[i][1] for i in self.itens) + (TAXA_ENTREGA if self.itens else 0)
    def resumo(self):
        if not self.itens: return "Carrinho vazio. Digite *cardápio*."
        linhas = [f"• {CARDAPIO[i][0]} — {moeda(CARDAPIO[i][1])}" for i in self.itens]
        linhas.append(f"Entrega: {moeda(TAXA_ENTREGA)}")
        linhas.append(f"*Total: {moeda(self.total())}*")
        if self.endereco: linhas.append(f"Endereço: {self.endereco}")
        if self.pagamento: linhas.append(f"Pagamento: {self.pagamento}")
        return "\n".join(linhas)

class Pizzaria:
    def __init__(self): self.pedidos = {}
    def responder(self, usuario, texto):
        p = self.pedidos.setdefault(usuario, Pedido())
        t = texto.strip().lower()
        if t in ("/start", "oi", "olá", "ola", "menu"):
            return ("🍕 *Pizzaria Império Digital*\nDigite: *cardápio*, *horário*, "
                    "*pedido*, *confirmar*, *cancelar* ou *atendente*.")
        if t in ("cardápio", "cardapio"):
            itens = "\n".join(f"{n}. {nome} — {moeda(preco)}" for n, (nome, preco) in CARDAPIO.items())
            return f"*Cardápio*\n{itens}\n\nPara pedir: *quero 1* (pode repetir)."
        if t in ("horário", "horario", "endereço", "endereco"):
            return f"{HORARIO}\n{ENDERECO}"
        if t.startswith("quero"):
            partes = t.replace("quero", "").replace(",", " ").split()
            adicionados = []
            for parte in partes:
                if parte.isdigit() and int(parte) in CARDAPIO:
                    p.itens.append(int(parte)); adicionados.append(CARDAPIO[int(parte)][0])
            if not adicionados: return "Não entendi o item. Veja o *cardápio* e tente *quero 1*."
            return "Adicionado: " + ", ".join(adicionados) + "\n\n" + p.resumo()
        if t.startswith("endereço:") or t.startswith("endereco:"):
            p.endereco = texto.split(":", 1)[1].strip()
            return f"Endereço anotado: {p.endereco}\n{p.resumo()}"
        if t.startswith("pagamento:"):
            forma = texto.split(":", 1)[1].strip().lower()
            if forma not in ("pix", "cartão", "cartao", "dinheiro"):
                return "Pagamento aceito: *pix*, *cartão* ou *dinheiro*. Ex.: pagamento: pix"
            p.pagamento = forma
            return f"Pagamento anotado: {forma}\n{p.resumo()}"
        if t == "pedido":
            return p.resumo()
        if t == "confirmar":
            if not p.itens: return "Carrinho vazio. Veja o *cardápio*."
            if not p.endereco: return "Falta o endereço. Ex.: *endereço: Rua A, 10 - Bairro*"
            if not p.pagamento: return "Falta o pagamento. Ex.: *pagamento: pix*"
            p.confirmado = True
            return f"✅ Pedido confirmado!\n{p.resumo()}\nTempo estimado: 40–60 min. Obrigado!"
        if t == "cancelar":
            self.pedidos[usuario] = Pedido()
            return "Pedido cancelado. Digite *cardápio* para começar de novo."
        if t == "atendente":
            return "Chamando atendente humano… Enquanto isso, seu pedido fica guardado aqui."
        return "Não entendi. Digite *menu* para ver as opções."

if __name__ == "__main__":
    bot = Pizzaria()
    print("Pizzaria Império Digital — digite 'sair' para encerrar")
    while True:
        msg = input("Você: ")
        if msg.strip().lower() == "sair": break
        print(bot.responder("local", msg))
