### Autenticação

| Método | Rota                 | Descrição                       |
| ------ | -------------------- | ------------------------------- |
| POST   | `/api/v1/auth/login` | Autentica usuário e retorna JWT |

---

### Catálogo (Rotas Públicas)

| Método | Rota                   | Descrição              | Observação                             |
| ------ | ---------------------- | ---------------------- | -------------------------------------- |
| GET    | `/api/v1/products`     | Lista os produtos      | Suporta query params: `?category=0-3m` |
| GET    | `/api/v1/products/:id` | Detalhes de um produto |                                        |

---

### Admin/Dashboard (Rotas Protegidas)

> **Requer Token JWT**

| Método | Rota                   | Descrição            |
| ------ | ---------------------- | -------------------- |
| POST   | `/api/v1/products`     | Cria um novo produto |
| PATCH  | `/api/v1/products/:id` | Atualiza um produto  |
| DELETE | `/api/v1/products/:id` | Remove um produto    |
