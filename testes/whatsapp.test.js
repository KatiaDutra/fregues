// Testes da mensagem e do link do WhatsApp.

import { test } from "node:test";
import assert from "node:assert/strict";
import { carregarLoja, semEspacoEspecial } from "./apoio.js";
import { criarPedido } from "../js/pedido.js";
import { montarMensagem, criarLink } from "../js/whatsapp.js";

const loja = carregarLoja();

function pedidoDeExemplo() {
  const pedido = criarPedido();
  pedido.cliente = "Ana";
  pedido.itens.push({ ...loja.cardapio.burgers[0], tipo: "burger", adicionais: [], combo: false, ponto: "Ao ponto" });
  pedido.entrega = { tipo: "entrega", bairro: "Centro", taxa: 5, endereco: "Rua das Flores, 10" };
  pedido.pagamento = "Pix";
  pedido.momentoPagamento = "pedido";
  return pedido;
}

test("a mensagem traz o número, os itens, a taxa e o total", () => {
  const mensagem = semEspacoEspecial(montarMensagem(pedidoDeExemplo(), loja, 17));

  assert.ok(mensagem.startsWith("*Novo pedido #17: Zé Burger*"));
  assert.ok(mensagem.includes("1x Clássico do Zé: R$ 28,00"));
  assert.ok(mensagem.includes("Taxa de entrega (Centro): R$ 5,00"));
  assert.ok(mensagem.includes("*Total: R$ 33,00*"));
  assert.ok(mensagem.includes("Aguardando pagamento"), "pago no pedido avisa que espera a confirmação");
});

test("na loja de demonstração, o link deixa a pessoa escolher o contato", () => {
  const link = criarLink(loja, "Olá");
  assert.equal(link, "https://wa.me/?text=Ol%C3%A1");
});

test("numa loja real, o link vai para o WhatsApp da loja", () => {
  const lojaReal = { ...loja, loja: { ...loja.loja, demonstracao: false, whatsapp: "5551999990000" } };
  assert.equal(criarLink(lojaReal, "Oi"), "https://wa.me/5551999990000?text=Oi");
});
