// Testes da exportação das vendas em CSV, no padrão que o Excel em português abre direto.

import { test } from "node:test";
import assert from "node:assert/strict";
import { dataDoFirestore } from "./apoio.js";
import { calcularPeriodo, csvDeVendas, nomeDoArquivo } from "../js/exportacao.js";

const venda = {
  numero: 42,
  data: dataDoFirestore(new Date(2026, 11, 10, 19, 30)),
  cliente: "Ana; da Silva",
  clienteId: "abc",
  tipoEntrega: "entrega",
  bairro: "Centro",
  formaPagamento: "Pix",
  momentoPagamento: "pedido",
  subtotal: 40,
  taxaEntrega: 5,
  total: 45,
  usouPremio: false,
};

test("o CSV usa ponto e vírgula, vírgula decimal e a marca de acentos do Excel", () => {
  const csv = csvDeVendas([venda]);
  const [cabecalho, linha] = csv.split("\r\n");

  assert.ok(csv.startsWith("﻿"), "começa com a marca BOM");
  assert.ok(cabecalho.includes("numero;data;hora;cliente"));
  assert.ok(linha.includes("45,00"), "valores com vírgula decimal");
  assert.ok(linha.includes("10/12/2026;19:30"));
});

test("um nome com ponto e vírgula vai entre aspas e não quebra as colunas", () => {
  const linha = csvDeVendas([venda]).split("\r\n")[1];
  assert.ok(linha.includes('"Ana; da Silva"'));
});

test("o período do mês passado vai do dia 1 ao início do mês atual", () => {
  const { inicio, fim, rotulo } = calcularPeriodo("mes-passado", new Date(2026, 0, 15));

  assert.equal(rotulo, "Mês passado");
  assert.deepEqual(inicio, new Date(2025, 11, 1), "a virada do ano também funciona");
  assert.deepEqual(fim, new Date(2026, 0, 1));
});

test("os últimos 7 dias incluem hoje", () => {
  const { inicio, fim } = calcularPeriodo("7dias", new Date(2026, 11, 12, 15, 0));
  assert.deepEqual(inicio, new Date(2026, 11, 6));
  assert.deepEqual(fim, new Date(2026, 11, 13));
});

test("o nome do arquivo mostra o período com o último dia incluído", () => {
  const periodo = calcularPeriodo("hoje", new Date(2026, 11, 12));
  assert.equal(nomeDoArquivo({ loja: { id: "ze-burger" } }, "vendas", periodo, "csv"),
    "ze-burger-vendas-2026-12-12-a-2026-12-12.csv");
});
