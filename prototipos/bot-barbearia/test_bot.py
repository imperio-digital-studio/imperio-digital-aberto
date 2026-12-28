import unittest
from datetime import date

from bot import Agenda, BotBarbearia, brl

# 2026-12-29 é terça-feira
TERCA = date(2026, 12, 29)


def novo_bot():
    return BotBarbearia(hoje=TERCA)


def agendar(bot, usuario="u1", servico="1", barbeiro="1", dia="1", hora="1", nome="João"):
    bot.responder(usuario, "menu")
    bot.responder(usuario, "1")
    bot.responder(usuario, servico)
    bot.responder(usuario, barbeiro)
    bot.responder(usuario, dia)
    bot.responder(usuario, hora)
    return bot.responder(usuario, nome)


class TestBotBarbearia(unittest.TestCase):
    def test_menu_e_servicos(self):
        bot = novo_bot()
        self.assertIn("Agendar", bot.responder("u", "oi"))
        self.assertIn("Corte social: R$ 30,00", bot.responder("u", "2"))

    def test_fluxo_agendamento_completo(self):
        bot = novo_bot()
        r = agendar(bot)
        self.assertIn("Agendado, João", r)
        self.assertIn("terça 29/12 às 09:00", r)
        self.assertIn("R$ 30,00", r)

    def test_horario_ocupado_sai_da_lista(self):
        bot = novo_bot()
        agendar(bot, "u1")
        bot.responder("u2", "menu"); bot.responder("u2", "1")
        bot.responder("u2", "1"); bot.responder("u2", "1")
        r = bot.responder("u2", "1")
        self.assertNotIn("09:00", r)
        self.assertIn("10:00", r)

    def test_sem_preferencia_pega_barbeiro_livre(self):
        agenda = Agenda()
        agenda.reservar(TERCA, "09:00", "Rafael", "A")
        self.assertEqual(agenda.reservar(TERCA, "09:00", "Sem preferência", "B"), "Lucas")
        self.assertIsNone(agenda.reservar(TERCA, "09:00", "Sem preferência", "C"))

    def test_domingo_fechado(self):
        agenda = Agenda()
        domingo = date(2027, 1, 3)
        self.assertEqual(agenda.horarios_livres(domingo, "Rafael"), [])
        self.assertIsNone(agenda.reservar(domingo, "09:00", "Rafael", "A"))

    def test_cancelar_libera_horario(self):
        bot = novo_bot()
        agendar(bot, "u1")
        bot.responder("u1", "4")
        r = bot.responder("u1", "João, 2026-12-29, 09:00")
        self.assertIn("cancelado", r)
        self.assertIn("09:00", bot.agenda.horarios_livres(TERCA, "Rafael"))

    def test_cancelar_inexistente_e_formato_errado(self):
        bot = novo_bot()
        bot.responder("u", "menu"); bot.responder("u", "4")
        self.assertIn("Não achei", bot.responder("u", "Maria, 2026-12-29, 09:00"))
        bot.responder("u", "4")
        self.assertIn("Formato", bot.responder("u", "qualquer coisa"))

    def test_entrada_invalida_nao_quebra(self):
        bot = novo_bot()
        self.assertIn("Não entendi", bot.responder("u", "xyz"))
        bot.responder("u", "1")
        self.assertIn("número do serviço", bot.responder("u", "99"))

    def test_combo_preco_e_brl(self):
        self.assertEqual(brl(1234.5), "R$ 1.234,50")
        bot = novo_bot()
        r = agendar(bot, servico="3", nome="Pedro")
        self.assertIn("Corte + barba", r)
        self.assertIn("R$ 50,00", r)

    def test_proximos_dias_pula_fechados(self):
        bot = BotBarbearia(hoje=date(2027, 1, 2))  # sábado
        dias = bot.proximos_dias()
        self.assertEqual(dias[0], date(2027, 1, 2))
        self.assertTrue(all(d.weekday() in (1, 2, 3, 4, 5) for d in dias))


if __name__ == "__main__":
    unittest.main(verbosity=2)
