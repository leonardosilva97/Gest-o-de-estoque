# Sistema de Gestão de Estoque

Sistema completo de gestão de estoque com Clean Architecture.

## 🚀 Como Rodar o Projeto

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Ambiente
O arquivo `.env` já está configurado para desenvolvimento:
```
VITE_API_URL=http://localhost:3001
```

### 3. Rodar o Projeto

#### Opção 1: Rodar tudo junto (recomendado)
```bash
npm run dev:all
```
Isso inicia:
- ✅ JSON Server (API mock) na porta 3001
- ✅ React App (Vite) na porta 5173

#### Opção 2: Rodar separadamente
```bash
# Terminal 1 - API
npm run api

# Terminal 2 - Frontend
npm run dev
```

### 4. Acessar
- **Frontend**: http://localhost:5173
- **API**: http://localhost:3001

## 📊 Dados de Teste

### Login (Mock - Para Testar)
- **Admin**: admin@gestao.com / (qualquer senha por enquanto)
- **Usuário 1**: maria@unidade1.com
- **Usuário 2**: joao@unidade2.com

### Endpoints da API (JSON Server)

| Recurso | Endpoint | Descrição |
|---------|----------|-----------|
| Usuários | `/users` | CRUD de usuários |
| Fornecedores | `/suppliers` | CRUD de fornecedores |
| Itens | `/items` | CRUD de itens licitados |
| Estoque | `/stockBalances` | Saldos de estoque |
| Requisições | `/requisitions` | Requisições de materiais |
| Movimentações | `/stockMovements` | Movimentações de estoque |
| Ordens | `/supplyOrders` | Ordens de fornecimento |
| Auditoria | `/auditLogs` | Logs de auditoria |

### Exemplos de Requisições

```bash
# Listar todos os usuários
curl http://localhost:3001/users

# Buscar usuário por ID
curl http://localhost:3001/users/1

# Criar novo usuário
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Novo User","email":"novo@test.com","unit":"Teste","role":"USER","status":"ACTIVE"}'

# Atualizar usuário
curl -X PUT http://localhost:3001/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Nome Atualizado"}'

# Deletar usuário
curl -X DELETE http://localhost:3001/users/1
```

### Filtros e Buscas
JSON Server suporta filtros automáticos:

```bash
# Buscar usuários ativos
curl http://localhost:3001/users?status=ACTIVE

# Buscar itens por categoria
curl http://localhost:3001/items?category=EXPEDIENTE

# Buscar requisições pendentes
curl http://localhost:3001/requisitions?status=PENDING

# Paginação
curl http://localhost:3001/users?_page=1&_limit=10

# Ordenação
curl http://localhost:3001/items?_sort=description&_order=asc
```

## 🏗️ Estrutura do Projeto

```
src/
├── adapters/          # Adaptadores para normalizar dados da API
├── components/        # Componentes React reutilizáveis
├── config/           # Configurações (API, etc)
├── domain/
│   └── entities/     # Entidades do domínio
├── gateways/         # Comunicação com API
├── presentation/
│   ├── components/   # Componentes de UI
│   └── pages/        # Páginas da aplicação
├── store/            # Estados globais (Zustand)
├── usecases/         # Casos de uso (lógica de negócio)
└── utils/            # Utilitários (formatters, validators)
```

## ✅ Módulos Implementados

- [x] **Componentes Base** (Table, Modal, Button, Input, Select, etc)
- [x] **Stores** (auth, user, item, supplier, stock, etc)
- [x] **Adapters** (todos os adapters prontos)
- [x] **Use Cases** (User, Item, Supplier)
- [x] **Página de Usuários** (CRUD completo)

## ⏳ Em Desenvolvimento

- [ ] Páginas de Items (ADMIN)
- [ ] Páginas de Suppliers (ADMIN)
- [ ] Páginas de Stock Control (ADMIN)
- [ ] Páginas de Requisições (USER + ADMIN)
- [ ] Páginas de Relatórios
- [ ] Sistema de Autenticação completo

## 🛠️ Tecnologias

- React 19
- TypeScript
- Vite
- Zustand (State Management)
- Tailwind CSS
- Framer Motion
- Axios
- JSON Server (Mock API)

## 📝 Scripts Disponíveis

```bash
npm run dev        # Inicia apenas o frontend
npm run api        # Inicia apenas o JSON Server
npm run dev:all    # Inicia frontend + API juntos
npm run build      # Build de produção
npm run preview    # Preview do build
npm run lint       # Linter
```

## 🎯 Próximos Passos

1. Implementar páginas restantes de CRUD
2. Conectar autenticação com JSON Server
3. Implementar fluxo completo de requisições
4. Adicionar relatórios e dashboards
5. Testes unitários e E2E
