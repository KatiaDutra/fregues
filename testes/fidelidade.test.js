// Testes do cartão fidelidade: telefone, identificação protegida e selos.

import { test } from "node:test";
import assert from "node:assert/strict";
import { carregarLoja, dataDoFirestore } from "./apoio.js";
import { normalizarTelefone, gerarIdDoCliente, selosValidos, temPremio } from "../js/fidelidade.js";

const loja = carregarLoja();
const UM_DIA = 24 * 60 * 60 * 1000;

test("aceita o telefone escrito de jeitos diferentes", () => {
  assert.equal(normalizarTelefone("(51) 99999-0000"), "51999990000");
  assert.equal(normalizarTelefone("51999990000"), "51999990000");
  assert.equal(normalizarTelefone("+55 51 99999-0000"), "51999990000");
  assert.equal(normalizarTelefone("(51) 3333-4444"), "5133334444", "telefone fixo, com 10 números");
});

test("recusa telefone incompleto", () => {
  assert.equal(normalizarTelefone("9999-0000"), null);
  assert.equal(normalizarTelefone("abc"), null);
});

test("a identificação do cliente é sempre a mesma e não mostra o telefone", async () => {
  const primeira = await gerarIdDoCliente("51999990000", "ze-burger");
  const segunda = await gerarIdDoCliente("51999990000", "ze-burger");

  assert.equal(primeira, segunda);
  assert.match(primeira, /^[0-9a-f]{64}$/, "um código SHA-256 de 64 caracteres");
  assert.ok(!primeira.includes("51999990000"));
});

test("o mesmo telefone gera identificações diferentes em lojas diferentes", async () => {
  const naLojaA = await gerarIdDoCliente("51999990000", "ze-burger");
  const naLojaB = await gerarIdDoCliente("51999990000", "outra-loja");
  assert.notEqual(naLojaA, naLojaB);
});

test("só contam os selos dentro da validade", () => {
  const agora = Date.now();
  const selos = [
    dataDoFirestore(new Date(agora - 10 * UM_DIA)),
    dataDoFirestore(new Date(agora - 179 * UM_DIA)),
    dataDoFirestore(new Date(agora - 200 * UM_DIA)),
  ];

  assert.equal(selosValidos(selos, 180).length, 2);
});

test("o prêmio sai ao completar os selos do cartão", () => {
  assert.equal(temPremio(9, loja), false);
  assert.equal(temPremio(10, loja), true);
});
