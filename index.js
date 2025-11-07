const express = require('express'); //npm install express --save

const produtosRouter = require('./routes/produtos.routes'); //Rotas

const port = 3000;
const app = express();

// Middleware para JSON
app.use(express.json());

// Rotas
app.use('/produtos', produtosRouter);

// Middleware de tratamento de erros (mesma ideia do projeto base)
app.use((err, req, res, next) => {
  // Se o erro já tiver status e mensagem
  if (err.status && err.message) {
    return res.status(err.status).json({ erro: err.message });
  }
  // Erro genérico
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
