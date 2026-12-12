# Roteiro de testes

Cenários para conferir manualmente o Freguês no navegador, no site publicado.
Os testes da equipe usam a **conta de demonstração** (botão "Entrar com a conta de demonstração" nos painéis).

Marque cada teste com `[x]` depois de executá-lo e confirmar o resultado esperado.

**Navegador utilizado:** Google Chrome (computador e celular)  **Data dos testes:** 12/12/2026

## Cliente (chat do Zé Burger)

- [x] **Teste 1 – Dúvidas pelo menu**
  - **Como testar:** abra o [Zé Burger](https://katiadutra.github.io/fregues/) e clique em "Horário", "Entrega" e "Pagamento".
  - **Resultado esperado:** o Chefe Zé responde cada dúvida com as informações da configuração da loja e volta ao menu.

- [x] **Teste 2 – Pedido com retirada e Pix**
  - **Como testar:** "Fazer pedido", escolha um burger, aceite o combo, escolha "Retirar no balcão", depois "Pagar agora" e Pix.
  - **Resultado esperado:** o resumo mostra itens, total e pagamento; ao enviar, aparecem o número do pedido, o botão do WhatsApp e a chave Pix com o botão de copiar.

- [x] **Teste 3 – Pedido com entrega**
  - **Como testar:** faça um pedido com "Entrega", escolha um bairro e digite só "Rua das Flores" como endereço.
  - **Resultado esperado:** o bot pede o endereço completo, com número (ou "s/n"); depois, o resumo mostra a taxa do bairro.

- [x] **Teste 4 – Editar o resumo**
  - **Como testar:** no resumo, use "Remover item" e depois "Adicionar itens".
  - **Resultado esperado:** o resumo é refeito com os novos itens e o total atualizado.

- [x] **Teste 5 – Cancelar o pedido**
  - **Como testar:** no resumo, clique em "Cancelar pedido".
  - **Resultado esperado:** aparece "Pedido cancelado" e nada é enviado para a cozinha.

- [x] **Teste 6 – Cartão fidelidade**
  - **Como testar:** faça um pedido informando um WhatsApp (por exemplo `51 99999-0000`) e, depois de o administrador confirmar o pagamento (teste 10), clique em "Cartão fidelidade" no menu.
  - **Resultado esperado:** o cartão mostra o selo registrado.

## Cozinha

- [x] **Teste 7 – Entrar na cozinha**
  - **Como testar:** abra o [painel da cozinha](https://katiadutra.github.io/fregues/cozinha.html) e clique em "Entrar com a conta de demonstração".
  - **Resultado esperado:** o painel abre, com o link "Pagamentos" no topo.

- [x] **Teste 8 – Pedido em tempo real**
  - **Como testar:** com a cozinha aberta, faça em outra aba um pedido com "Pagar na entrega".
  - **Resultado esperado:** o pedido aparece na cozinha sem recarregar a página, com aviso sonoro.

- [x] **Teste 9 – Pedido pago no ato espera o pagamento**
  - **Como testar:** faça um pedido com **"Pagar agora"** e Pix. Atenção: o Pix também aparece em "Pagar na entrega", e aí o pedido vai direto para a cozinha, como no teste 8.
  - **Resultado esperado:** o pedido **não** aparece na cozinha até o administrador confirmar o pagamento.

## Administrador (pagamentos)

- [x] **Teste 10 – Confirmar pagamento**
  - **Como testar:** em "Pagamentos", confirme o pagamento do pedido do teste 9.
  - **Resultado esperado:** o pedido sai da fila de pagamentos e passa a aparecer na cozinha.

- [x] **Teste 11 – Preparo e entrega**
  - **Como testar:** na cozinha, avance o pedido até "pronto"; em "Pagamentos", marque a entrega.
  - **Resultado esperado:** o pedido é finalizado e o caixa do dia mostra o valor recebido.

- [x] **Teste 12 – Avaliação**
  - **Como testar:** no chat do pedido finalizado, avalie com uma nota e um comentário.
  - **Resultado esperado:** a avaliação aparece no painel do administrador, com a nota média atualizada.

- [x] **Teste 13 – Exportar vendas**
  - **Como testar:** em "Exportar vendas", escolha o período de hoje e baixe o CSV.
  - **Resultado esperado:** o arquivo traz as vendas confirmadas no formato do [contrato de dados](docs/contrato-de-dados.md).

## Aplicativo

- [x] **Teste 14 – Instalar o chat**
  - **Como testar:** no celular (Chrome), abra o Zé Burger e use "Adicionar à tela inicial" ou o convite de instalação.
  - **Resultado esperado:** o app aparece com o nome e o ícone da loja e abre sem a barra do navegador.
