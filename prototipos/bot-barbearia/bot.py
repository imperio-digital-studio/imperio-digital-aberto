"""Bot Telegram de agendamento de barbearia — Império Digital (original, pt-BR).

Protótipo sem chave/rede: lógica pura de conversa e agenda, só biblioteca
padrão. Para plugar no Telegram real, ligar `responder()` ao Bot API oficial
com token do dono (nunca embutir token no código).
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, timedelta

SERVICOS = {
    "corte": ("Corte social", 30.00, 40),
    "barba": ("Barba", 25.00, 30),
    "combo": ("Corte + barba", 50.00, 70),
    "pezinho": ("Pezinho", 15.00, 15),
}
BARBEIROS = ["Rafael", "Lucas", "Sem preferência"]
# Seg=0 ... Dom=6 ; fechado domingo e segunda
HORARIOS = {
    1: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    2: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    3: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    4: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
    5: ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"],
}
ENDERECO = "Rua Exemplo, 123 — Centro (trocar pelo endereço real)"
DIAS_PT = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"]


def brl(v: float) -> str:
    return f"R$ {v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


@dataclass
class Agenda:
    """Reservas em memória: {(data_iso, hora, barbeiro): nome}."""
    reservas: dict = field(default_factory=dict)

    def horarios_livres(self, dia: date, barbeiro: str) -> list[str]:
        base = HORARIOS.get(dia.weekday(), [])
        if barbeiro == "Sem preferência":
            # livre se ao menos um barbeiro estiver livre
            return [h for h in base
                    if any((dia.isoformat(), h, b) not in self.reservas
                           for b in BARBEIROS[:2])]
        return [h for h in base
                if (dia.isoformat(), h, barbeiro) not in self.reservas]

    def reservar(self, dia: date, hora: str, barbeiro: str, nome: str) -> str | None:
        """Retorna barbeiro efetivo ou None se ocupado/fechado."""
        if hora not in HORARIOS.get(dia.weekday(), []):
            return None
        candidatos = BARBEIROS[:2] if barbeiro == "Sem preferência" else [barbeiro]
        for b in candidatos:
            chave = (dia.isoformat(), hora, b)
            if chave not in self.reservas:
                self.reservas[chave] = nome
                return b
        return None

    def cancelar(self, dia: date, hora: str, nome: str) -> bool:
        for chave in list(self.reservas):
            if chave[0] == dia.isoformat() and chave[1] == hora \
                    and self.reservas[chave].lower() == nome.lower():
                del self.reservas[chave]
                return True
        return False


@dataclass
class Sessao:
    etapa: str = "menu"
    servico: str | None = None
    barbeiro: str | None = None
    dia: date | None = None
    hora: str | None = None
    nome: str | None = None


class BotBarbearia:
    def __init__(self, agenda: Agenda | None = None, hoje: date | None = None):
        self.agenda = agenda or Agenda()
        self.hoje = hoje or date.today()
        self.sessoes: dict[str, Sessao] = {}

    # --- textos ---
    def menu(self) -> str:
        linhas = ["💈 *Barbearia Império Digital*", "Escolha pelo número:",
                  "1 — Agendar horário", "2 — Serviços e preços",
                  "3 — Horário de funcionamento e endereço",
                  "4 — Cancelar agendamento", "0 — Falar com atendente"]
        return "\n".join(linhas)

    def servicos_texto(self) -> str:
        linhas = ["Serviços:"]
        for i, (nome, preco, min_) in enumerate(SERVICOS.values(), 1):
            linhas.append(f"{i} — {nome}: {brl(preco)} (~{min_} min)")
        return "\n".join(linhas)

    def proximos_dias(self) -> list[date]:
        dias, d = [], self.hoje
        while len(dias) < 5:
            if d.weekday() in HORARIOS:
                dias.append(d)
            d += timedelta(days=1)
        return dias

    # --- conversa ---
    def responder(self, usuario: str, texto: str) -> str:
        s = self.sessoes.setdefault(usuario, Sessao())
        t = (texto or "").strip().lower()

        if t in ("menu", "/start", "oi", "olá", "ola"):
            s.etapa = "menu"
            return self.menu()

        if s.etapa == "menu":
            if t == "1":
                s.etapa = "servico"
                return "Qual serviço?\n" + self.servicos_texto()
            if t == "2":
                return self.servicos_texto() + "\n\nDigite 1 para agendar ou menu."
            if t == "3":
                return ("Ter a sex 9h–18h (sex até 19h), sáb 8h–17h. "
                        "Fechado domingo e segunda.\n" + ENDERECO +
                        "\n\nDigite menu para voltar.")
            if t == "4":
                s.etapa = "cancelar"
                return "Para cancelar, envie: nome, dia (AAAA-MM-DD) e hora. Ex.: João, 2026-12-30, 10:00"
            if t == "0":
                return "Chamando o atendente… Se demorar, ligue no horário comercial. Digite menu para voltar."
            return "Não entendi. Digite menu para ver as opções."

        if s.etapa == "servico":
            chaves = list(SERVICOS)
            if t.isdigit() and 1 <= int(t) <= len(chaves):
                s.servico = chaves[int(t) - 1]
                s.etapa = "barbeiro"
                op = "\n".join(f"{i} — {b}" for i, b in enumerate(BARBEIROS, 1))
                return "Com qual barbeiro?\n" + op
            return "Escolha o número do serviço:\n" + self.servicos_texto()

        if s.etapa == "barbeiro":
            if t.isdigit() and 1 <= int(t) <= len(BARBEIROS):
                s.barbeiro = BARBEIROS[int(t) - 1]
                s.etapa = "dia"
                op = "\n".join(
                    f"{i} — {DIAS_PT[d.weekday()]} {d.strftime('%d/%m')}"
                    for i, d in enumerate(self.proximos_dias(), 1))
                return "Qual dia?\n" + op
            return "Escolha 1, 2 ou 3."

        if s.etapa == "dia":
            dias = self.proximos_dias()
            if t.isdigit() and 1 <= int(t) <= len(dias):
                s.dia = dias[int(t) - 1]
                livres = self.agenda.horarios_livres(s.dia, s.barbeiro)
                if not livres:
                    s.etapa = "menu"
                    return "Esse dia lotou para esse barbeiro. Digite 1 para tentar outro."
                s.etapa = "hora"
                op = "\n".join(f"{i} — {h}" for i, h in enumerate(livres, 1))
                return f"Horários livres em {s.dia.strftime('%d/%m')}:\n" + op
            return "Escolha o número do dia."

        if s.etapa == "hora":
            livres = self.agenda.horarios_livres(s.dia, s.barbeiro)
            if t.isdigit() and 1 <= int(t) <= len(livres):
                s.hora = livres[int(t) - 1]
                s.etapa = "nome"
                return "Qual seu nome para reservar?"
            return "Escolha o número do horário."

        if s.etapa == "nome":
            if len(t) < 2:
                return "Me diga seu nome, por favor."
            s.nome = texto.strip().title()
            efetivo = self.agenda.reservar(s.dia, s.hora, s.barbeiro, s.nome)
            nome_s, preco, min_ = SERVICOS[s.servico]
            s.etapa = "menu"
            if efetivo is None:
                return "Esse horário acabou de ser ocupado. Digite 1 para escolher outro."
            return (f"✅ Agendado, {s.nome}!\n{nome_s} com {efetivo}\n"
                    f"{DIAS_PT[s.dia.weekday()]} {s.dia.strftime('%d/%m')} às {s.hora} "
                    f"(~{min_} min) — {brl(preco)}\n{ENDERECO}\n"
                    "Chegue 5 min antes. Para cancelar: menu → 4.")

        if s.etapa == "cancelar":
            s.etapa = "menu"
            try:
                nome, dia_txt, hora = [p.strip() for p in texto.split(",")]
                dia = date.fromisoformat(dia_txt)
            except ValueError:
                return "Formato: nome, AAAA-MM-DD, HH:MM. Digite menu e tente de novo."
            if self.agenda.cancelar(dia, hora, nome):
                return f"Agendamento de {nome.title()} em {dia.strftime('%d/%m')} às {hora} cancelado."
            return "Não achei esse agendamento. Confira nome, dia e hora."

        s.etapa = "menu"
        return self.menu()
