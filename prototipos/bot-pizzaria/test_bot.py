import unittest
from bot import Pizzaria, moeda

class TestPizzaria(unittest.TestCase):
    def setUp(self): self.b = Pizzaria()
    def test_menu(self): self.assertIn("cardápio", self.b.responder("u", "/start"))
    def test_cardapio_preco(self): self.assertIn("R$ 39,90", self.b.responder("u", "cardápio"))
    def test_horario(self): self.assertIn("18h", self.b.responder("u", "horário"))
    def test_pedido_total(self):
        self.b.responder("u", "quero 1 5")
        r = self.b.responder("u", "pedido")
        self.assertIn("R$ 57,90", r)  # 39,90+12,00+6,00 entrega
    def test_item_invalido(self): self.assertIn("Não entendi", self.b.responder("u", "quero 99"))
    def test_confirmar_sem_endereco(self):
        self.b.responder("u", "quero 2")
        self.assertIn("endereço", self.b.responder("u", "confirmar"))
    def test_fluxo_completo(self):
        self.b.responder("u", "quero 3")
        self.b.responder("u", "endereço: Rua A, 10 - Centro")
        self.b.responder("u", "pagamento: pix")
        r = self.b.responder("u", "confirmar")
        self.assertIn("confirmado", r); self.assertIn("R$ 53,90", r)
    def test_pagamento_invalido(self): self.assertIn("aceito", self.b.responder("u", "pagamento: cheque"))
    def test_cancelar(self):
        self.b.responder("u", "quero 1"); self.b.responder("u", "cancelar")
        self.assertIn("vazio", self.b.responder("u", "pedido"))
    def test_usuarios_separados(self):
        self.b.responder("a", "quero 1")
        self.assertIn("vazio", self.b.responder("b", "pedido"))
    def test_moeda(self): self.assertEqual(moeda(1234.5), "R$ 1.234,50")

if __name__ == "__main__":
    unittest.main(verbosity=2)
