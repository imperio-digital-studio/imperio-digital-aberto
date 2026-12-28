import unittest
from bot import responder, moeda, SESSOES

class TestBot(unittest.TestCase):
    def setUp(self): SESSOES.clear()
    def test_menu(self): self.assertIn("cardápio", responder(1, "/start").lower())
    def test_horarios(self): self.assertIn("9h", responder(1, "2"))
    def test_cardapio_preco(self): self.assertIn("R$ 19,90", responder(1, "1"))
    def test_pedido_e_confirmar(self):
        r = responder(7, "pedir 1 3")
        self.assertIn("R$ 69,80", r)
        self.assertIn("confirmado", responder(7, "confirmar").lower())
        self.assertIn("vazio", responder(7, "confirmar").lower())
    def test_item_invalido(self): self.assertIn("Não entendi", responder(1, "pedir 99"))
    def test_cancelar(self):
        responder(2, "pedir 2"); self.assertIn("cancelado", responder(2, "cancelar"))
    def test_desconhecido_mostra_menu(self): self.assertIn("Escolha", responder(1, "xyz"))
    def test_moeda(self): self.assertEqual(moeda(123456), "R$ 1.234,56")

if __name__ == "__main__":
    unittest.main(verbosity=2)
