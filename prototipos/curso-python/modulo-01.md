# Módulo 1 — Primeiros passos em Python

Carga estimada: 2 horas (leitura + exercícios). Objetivo: escrever
programas curtos que recebem dados, calculam e mostram resultado.

## Aula 1 — Mostrar e guardar: print e variáveis

`print()` mostra texto na tela. Variável guarda um valor com um nome:

```python
loja = "Padaria da Ana"
preco_pao = 0.90
print(loja)
print("Pão francês:", preco_pao)
```

Regras práticas: nome sem espaço e sem acento (`preco_pao`, não
`preço pão`); texto entre aspas; número decimal com ponto (`0.90`).

## Aula 2 — Tipos e contas

- `str` texto: `"maria"`, `"R$ 10"`
- `int` inteiro: `3`, `2026`
- `float` decimal: `4.50`
- `bool` verdadeiro/falso: `True`, `False`

```python
quantidade = 4
preco = 4.50
total = quantidade * preco
print(total)          # 18.0
print(type(total))    # <class 'float'>
```

Operadores: `+  -  *  /` (divisão), `//` (divisão inteira),
`%` (resto), `**` (potência). Cuidado: `"2" + "3"` junta texto e dá
`"23"`; `2 + 3` soma e dá `5`.

## Aula 3 — Entrada do usuário e conversão

`input()` sempre devolve texto. Para calcular, converta:

```python
nome = input("Seu nome: ")
idade = int(input("Sua idade: "))
print(f"Olá, {nome}! Ano que vem você faz {idade + 1}.")
```

A letra `f` antes das aspas permite colocar variável dentro do texto
com `{}` — é a f-string, o jeito mais legível de montar mensagens.
Para dinheiro, formate com duas casas: `f"Total: R$ {total:.2f}"`.

## Aula 4 — Decidir com if / else

```python
total = 85.0
if total >= 100:
    print("Frete grátis!")
else:
    falta = 100 - total
    print(f"Faltam R$ {falta:.2f} para frete grátis.")
```

Comparações: `==` igual, `!=` diferente, `>  <  >=  <=`.
O bloco dentro do `if` é indentado com 4 espaços — em Python a
indentação faz parte da sintaxe, não é enfeite.

## Resumo do módulo

Você já sabe: mostrar com `print`, guardar em variáveis, reconhecer
tipos, fazer contas, ler com `input` convertendo o tipo, montar texto
com f-string e decidir com `if/else`. Agora pratique em
`exercicios.py` — errar no exercício é o caminho normal, não falha.
