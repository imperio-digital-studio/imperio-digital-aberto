# Império Digital — Templates de loja, licença livre (rodada 2)

Data: 27/12/2026. Agente 26/39. Complementa `templates.md` sem repetir. Regra: licença conferida na fonte oficial/repo, adaptar de verdade pt-BR (Pix, WhatsApp, frete/retirada, LGPD), manter avisos, nunca vender cópia crua. Nada baixado/executado.

## Novos candidatos

| Candidato | URL oficial | Licença exata | Adaptar p/ loja Brasil | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Bagisto (Laravel/Vue) | https://github.com/bagisto | MIT (core; extensões/temas Webkul pagos à parte) | Loja completa/marketplace pt-BR, Pix via provedor, painel traduzido | Alto | Vender instalação/suporte com aviso MIT | Pesado p/ pequeno; conferir cada extensão antes de usar |
| Sylius Standard (Symfony) | http://github.com:443/Sylius/Sylius-Standard | MIT (core; Sylius Plus pago) | Loja sob medida B2B/catálogo, checkout Pix, pt-BR | Alto | Vender projeto/suporte com aviso MIT | Framework, não loja pronta; Plus sem preço público |
| OpenCart | https://github.com/opencart/opencart/blob/master/composer.json | GPL-3.0-or-later (composer.json oficial) | Loja PHP leve multi-loja, tema pt-BR, Pix/retirada | Médio | Vender instalação; derivado distribuído sob GPL | Marketplace tem módulos pagos/termos próprios |
| Storeplate (Astro+Shopify) | https://github.com/zeon-studio/storeplate | MIT código; imagens demo sem permissão de uso | Vitrine rápida Shopify pt-BR, busca/filtros/carrinho | Médio | Vender adaptação com aviso MIT | Exige Shopify pago; trocar todas imagens demo |
| HyperUI (componentes Tailwind) | https://github.com/markmead/hyperui/blob/HEAD/README.md | MIT | Montar vitrine própria: cards, carrinho, coleções pt-BR | Baixo | Vender kit/serviço com aviso MIT | Só markup, sem JS/checkout — comportamento é nosso |
| daisyUI (Tailwind) | https://github.com/saadeghi/daisyui | MIT (biblioteca; templates da loja deles pagos) | Tema de loja rápido com temas prontos, pt-BR | Baixo | Vender adaptação com aviso MIT | Não confundir com templates pagos da daisyUI Store |

## Armadilhas — não tratar como livre simples

- **Shopify Dawn** https://github.com/Shopify/dawn — NÃO é MIT: licença própria "source available", uso limitado a temas Shopify/Theme Store. Sites terceiros chamam de MIT, está errado. Só usar dentro da Shopify, não revender como template nosso.
- **Vendure** https://github.com/vendurehq/vendure — GPLv3 desde v3 (MIT só até v2.3, sem suporte). Usar só com fonte GPL ao entregar, ou licença comercial paga.
- **Next.js Commerce (Vercel)** https://github.com/vercel/commerce — MIT, mas repo arquivado/depreciado; desenvolvimento migrou. Não basear loja nova nele sem testar manutenção.

## Prioridade desta rodada
1. HyperUI/daisyUI p/ vitrine-catálogo WhatsApp barata (baixo esforço, MIT limpo).
2. OpenCart p/ loja editável leve quando WordPress não servir (GPL consciente).
3. Bagisto/Sylius só cliente com volume e suporte mensal.
