// Testes das regras do pedido: preços, combo, taxa de entrega e pedido mínimo.

import { test } from "node:test";
import assert from "node:assert/strict";
import { carregarLoja, semEspacoEspecial } from "./apoio.js";
import {
  criarPedido, precoDoCombo, precoDoItem, calcularSubtotal, calcularTaxa, calcularTotal,
  faltaParaMinimo, agruparItens, descreverPagamento, podeAvaliar, formatarPreco, enderecoCompleto,
} from "../js/pedido.js";

const loja = carregarLoja();

// Monta um burger como o fluxo do pedido monta
function burger(id, { adicionais = [], combo = false } = {}) {
  const item = loja.cardapio.burgers.find((b) => b.id === id);
  const extras = adicionais.map((idAdicional) => loja.cardapio.adicionais.find((a) => a.id === idAdicional));
  return { ...item, tipo: "burger", adicionais: extras, combo, ponto: null };
}

function bebida(id) {
  return { ...loja.cardapio.bebidas.find((b) => b.id === id), tipo: "bebida" };
}

test("o combo custa a soma dos itens menos o desconto", () => {
  // Batata (14) + refrigerante (6) - desconto (6) = 14
  assert.equal(precoDoCombo(loja), 14);
});

test("o preço do burger soma os adicionais e o combo", () => {
  assert.equal(precoDoItem(burger("classico"), loja), 28);
  assert.equal(precoDoItem(burger("classico", { adicionais: ["bacon", "ovo"] }), loja), 35);
  assert.equal(precoDoItem(burger("classico", { adicionais: ["bacon"], combo: true }), loja), 46);
});

test("itens que não são burger usam o preço do cardápio", () => {
  assert.equal(precoDoItem(bebida("suco"), loja), 9);
});

test("a retirada no balcão não cobra taxa de entrega", () => {
  const pedido = criarPedido();
  pedido.itens.push(burger("smash-duplo"));
  pedido.entrega = { tipo: "retirada" };

  assert.equal(calcularTaxa(pedido), 0);
  assert.equal(calcularTotal(pedido, loja), 32);
});

test("a entrega soma a taxa do bairro ao total", () => {
  const pedido = criarPedido();
  pedido.itens.push(burger("smash-duplo"), bebida("refri-lata"));
  pedido.entrega = { tipo: "entrega", bairro: "Vila Nova", taxa: 7, endereco: "Rua das Flores, 10" };

  assert.equal(calcularSubtotal(pedido, loja), 38);
  assert.equal(calcularTotal(pedido, loja), 45);
});

test("avisa quanto falta para o pedido mínimo da entrega", () => {
  const pedido = criarPedido();
  pedido.itens.push(bebida("refri-lata"));
  pedido.entrega = { tipo: "entrega", bairro: "Centro", taxa: 5 };

  // Pedido mínimo de 30, com 6 no carrinho: faltam 24
  assert.equal(faltaParaMinimo(pedido, loja), 24);

  pedido.entrega = { tipo: "retirada" };
  assert.equal(faltaParaMinimo(pedido, loja), 0, "na retirada não existe pedido mínimo");
});

test("itens iguais são agrupados com a quantidade", () => {
  const pedido = criarPedido();
  pedido.itens.push(bebida("refri-lata"), burger("frango"), bebida("refri-lata"));

  const grupos = agruparItens(pedido, loja);
  const refrigerantes = grupos.find((grupo) => grupo.produtoId === "refri-lata");

  assert.equal(grupos.length, 2);
  assert.equal(refrigerantes.quantidade, 2);
  assert.equal(refrigerantes.precoTotal, 12);
});

test("descreve o pagamento como aparece no resumo", () => {
  const pedido = criarPedido();
  pedido.entrega = { tipo: "retirada" };
  pedido.pagamento = "Dinheiro";
  pedido.momentoPagamento = "recebimento";
  pedido.troco = 50;

  assert.equal(semEspacoEspecial(descreverPagamento(pedido)), "Dinheiro na retirada, troco para R$ 50,00");

  pedido.pagamento = "Pix";
  pedido.momentoPagamento = "pedido";
  pedido.troco = null;
  assert.equal(descreverPagamento(pedido), "Pix, pago no pedido");
});

test("o cliente só avalia depois de finalizado e pago", () => {
  assert.equal(podeAvaliar({ status: "finalizado", situacaoPagamento: "confirmado" }), true);
  assert.equal(podeAvaliar({ status: "finalizado", situacaoPagamento: "pendente" }), false);
  assert.equal(podeAvaliar({ status: "pronto", situacaoPagamento: "confirmado" }), false);
});

test("formata o preço em reais", () => {
  assert.equal(semEspacoEspecial(formatarPreco(1234.5)), "R$ 1.234,50");
});

test("o endereço de entrega precisa ter rua e número", () => {
  assert.equal(enderecoCompleto("Rua das Flores"), false, "sem número, o bot pede de novo");
  assert.equal(enderecoCompleto("123"), false, "só o número também não basta");
  assert.equal(enderecoCompleto("Rua das Flores, 10"), true);
  assert.equal(enderecoCompleto("Av. Brasil 1500, apto 302"), true);
  assert.equal(enderecoCompleto("Rua das Flores s/n"), true, "casa sem número");
  assert.equal(enderecoCompleto("Estrada do Sítio, sem número"), true);
});
