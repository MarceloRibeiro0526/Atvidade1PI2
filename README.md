```bash
npm init -y
npm install express
node index.js
# Servidor em http://localhost:3000
```

```json
{ "id": number, "nome": "string", "preco": number }
```

## Rota

- **POST /produtos** → cria produto. Valida `id` numérico e único. **201 Created**.
- **GET /produtos** → lista todos.
- **GET /produtos/:id** → busca por id. **404** se não encontrar.
- **PUT /produtos/:id** → atualiza `nome` e `preco`. **404** se não encontrar.
- **PATCH /produtos/:id** → atualiza parcialmente. **404** se não encontrar.
- **DELETE /produtos/:id** → remove. **204 No Content** em sucesso; **404** se não encontrar.

## Status Codes

- **201** criação bem-sucedida
- **204** remoção sem corpo
- **404** não encontrado
- **400** requisição inválida (ID inválido, tipos errados, etc.)
- **500** erro interno genérico
