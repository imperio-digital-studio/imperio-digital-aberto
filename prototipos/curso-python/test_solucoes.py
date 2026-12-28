import unittest

from solucoes import (
    idade_ano_que_vem,
    mensagem_frete,
    saudacao,
    total_compra,
    troco,
)


class TestModulo01(unittest.TestCase):
    def test_saudacao(self):
        self.assertEqual(
            saudacao("Ana"),
            "Olá, Ana! Bem-vindo(a) à Império Digital.",
        )

    def test_total_compra(self):
        self.assertEqual(total_compra(4, 4.50), 18.0)
        self.assertEqual(total_compra(3, 0.90), 2.7)

    def test_idade_ano_que_vem_converte_texto(self):
        self.assertEqual(idade_ano_que_vem("30"), 31)

    def test_mensagem_frete_gratis_no_limite(self):
        self.assertEqual(mensagem_frete(100), "Frete grátis!")
        self.assertEqual(mensagem_frete(150.5), "Frete grátis!")

    def test_mensagem_frete_abaixo_do_limite(self):
        self.assertEqual(
            mensagem_frete(85.0),
            "Faltam R$ 15.00 para frete grátis.",
        )

    def test_troco(self):
        self.assertEqual(troco(50, 32.90), 17.10)
        self.assertEqual(troco(20, 20), 0)

    def test_troco_insuficiente(self):
        self.assertIsNone(troco(10, 25))


if __name__ == "__main__":
    unittest.main()
