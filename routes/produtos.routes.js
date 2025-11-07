// /routes/produtos.routes.js
// CRUD em memória para Produtos
// Schema do produto: { id: number, nome: string, preco: number }

const express = require('express');
const router = express.Router();

// "Banco" em memória
let produtos = [];

// Funções auxiliares
function isNumero(val) {
  return typeof val === 'number' && !Number.isNaN(val);
}

function validaProdutoCompleto(body) {
  const { id, nome, preco } = body;
  if (!isNumero(id)) {
    return { ok: false, msg: 'ID deve ser numérico' };
  }
  if (typeof nome !== 'string' || !nome.trim()) {
    return { ok: false, msg: 'Nome deve ser uma string não vazia' };
  }
  if (!isNumero(preco)) {
    return { ok: false, msg: 'Preço deve ser numérico' };
  }
  return { ok: true };
}

// POST /produtos -> cria
router.post('/', (req, res, next) => {
  try {
    const { id, nome, preco } = req.body;

    // valida campos completos
    const valid = validaProdutoCompleto(req.body);
    if (!valid.ok) {
      return res.status(400).json({ erro: valid.msg });
    }

    // id único
    const jaExiste = produtos.some((p) => p.id === id);
    if (jaExiste) {
      return res.status(400).json({ erro: 'ID já existente' });
    }

    const novo = { id, nome, preco };
    produtos.push(novo);
    return res.status(201).json(novo);
  } catch (error) {
    next(error);
  }
});

// GET /produtos -> lista todos
router.get('/', (req, res, next) => {
  try {
    return res.json(produtos);
  } catch (error) {
    next(error);
  }
});

// GET /produtos/:id -> busca por id
router.get('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }
    const prod = produtos.find((p) => p.id === id);
    if (!prod) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }
    return res.json(prod);
  } catch (error) {
    next(error);
  }
});

// PUT /produtos/:id -> atualiza todos os campos (nome, preco)
router.put('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    const idx = produtos.findIndex((p) => p.id === id);
    if (idx === -1) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    const { nome, preco } = req.body;
    // ambos obrigatórios no PUT
    if (typeof nome !== 'string' || !nome.trim()) {
      return res.status(400).json({ erro: 'Nome deve ser uma string não vazia' });
    }
    if (!isNumero(preco)) {
      return res.status(400).json({ erro: 'Preço deve ser numérico' });
    }

    produtos[idx] = { ...produtos[idx], nome, preco };
    return res.json(produtos[idx]);
  } catch (error) {
    next(error);
  }
});

// PATCH /produtos/:id -> atualiza parcialmente
router.patch('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    const prod = produtos.find((p) => p.id === id);
    if (!prod) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    const { nome, preco } = req.body;
    if (nome !== undefined) {
      if (typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({ erro: 'Nome deve ser uma string não vazia' });
      }
      prod.nome = nome;
    }
    if (preco !== undefined) {
      if (!isNumero(preco)) {
        return res.status(400).json({ erro: 'Preço deve ser numérico' });
      }
      prod.preco = preco;
    }

    return res.json(prod);
  } catch (error) {
    next(error);
  }
});

// DELETE /produtos/:id -> remove
router.delete('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    const idx = produtos.findIndex((p) => p.id === id);
    if (idx === -1) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    produtos.splice(idx, 1);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
