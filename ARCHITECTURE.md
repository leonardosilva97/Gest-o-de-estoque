# Arquitetura do Sistema de Gestão de Estoque

## 📋 Visão Geral

Este sistema foi desenvolvido seguindo os princípios de **Clean Architecture**, garantindo separação clara de responsabilidades, testabilidade e manutenibilidade.

## 🏗️ Estrutura de Camadas

```
src/
├── domain/              # Entidades e regras de negócio puras
├── usecases/           # Casos de uso (lógica de aplicação)
├── adapters/           # Normalização de dados (API → Domain)
├── gateways/           # Comunicação com APIs externas
├── store/              # Estado global (Zustand)
└── presentation/       # UI (Pages + Components)
```

### 1. Domain Layer (Entidades)

**Responsabilidade:** Definir as entidades do domínio e suas regras de negócio puras.

**Localização:** `src/domain/entities/`

**Entidades:**
- `User` - Usuários do sistema (ADMIN ou USER)
- `Item` - Itens licitados
- `Supplier` - Fornecedores
- `Stock` - Controle de estoque (saldos e movimentações)
- `Requisition` - Requisições de materiais
- `SupplyOrder` - Ordens de fornecimento
- `AuditLog` - Logs de auditoria

**Princípio:** Nenhuma dependência externa. Apenas TypeScript puro.

### 2. Gateways (Comunicação Externa)

**Responsabilidade:** Fazer requisições HTTP para o backend.

**Localização:** `src/gateways/`

**Gateways:**
- `AuthGateway` - Autenticação
- `UserGateway` - Gerenciamento de usuários
- `ItemGateway` - Itens licitados
- `SupplierGateway` - Fornecedores
- `StockGateway` - Estoque
- `RequisitionGateway` - Requisições
- `SupplyOrderGateway` - Ordens de fornecimento
- `AuditGateway` - Logs de auditoria

**Princípio:** Apenas comunicação. Sem regras de negócio.

### 3. Adapters (Normalização de Dados) ⚠️ OBRIGATÓRIO

**Responsabilidade:** Converter dados da API para entidades do domínio.

**Localização:** `src/adapters/`

**Adapters:**
- `UserAdapter`
- `ItemAdapter`
- `SupplierAdapter`
- `StockAdapter`
- `RequisitionAdapter`
- `SupplyOrderAdapter`
- `AuditAdapter`

**Princípio:** 
- ✅ Toda resposta da API DEVE passar por um Adapter
- ✅ Validação de estrutura
- ✅ Proteção da UI contra dados inválidos
- ❌ Nenhuma tela pode consumir diretamente a API

**Exemplo:**
```typescript
// ❌ ERRADO - UI consumindo API diretamente
const response = await itemGateway.getAll();
setItems(response.data); // Dados crus da API

// ✅ CORRETO - Usando Adapter
const response = await itemGateway.getAll();
const items = ItemAdapter.safeToDomainList(response.data);
setItems(items); // Dados normalizados
```

### 4. Use Cases (Regras de Negócio)

**Responsabilidade:** Implementar regras de negócio e orquestrar operações.

**Localização:** `src/usecases/`

**Use Cases Implementados:**
- `LoginUseCase` - Autenticação
- `LogoutUseCase` - Logout
- `CreateRequisitionUseCase` - Criar requisição
- `ApproveRequisitionUseCase` - Aprovar requisição
- `RejectRequisitionUseCase` - Reprovar requisição
- `RegisterStockEntryUseCase` - Entrada de estoque
- `RegisterStockAdjustmentUseCase` - Ajuste de estoque

**Princípio:**
- ✅ Validações de negócio
- ✅ Orquestração de múltiplos gateways
- ✅ Garantia de integridade
- ❌ Sem acesso direto à UI

**Exemplo:**
```typescript
export class CreateRequisitionUseCase {
  async execute(input: CreateRequisitionInput): Promise<CreateRequisitionOutput> {
    // 1. Validações
    if (!input.items || input.items.length === 0) {
      return { success: false, error: 'Adicione pelo menos um item' };
    }

    // 2. Verificar estoque disponível
    const stockResponse = await stockGateway.getAllBalances();
    const stockBalances = StockAdapter.balanceToDomainList(stockResponse.data);
    
    // 3. Validar disponibilidade
    for (const item of input.items) {
      const available = stockBalances.find(s => s.itemId === item.itemId)?.quantity || 0;
      if (item.quantity > available) {
        return { success: false, error: 'Estoque insuficiente' };
      }
    }

    // 4. Criar requisição
    const response = await requisitionGateway.create(input);
    return { success: true, requisition: RequisitionAdapter.toDomain(response.data) };
  }
}
```

### 5. Store (Estado Global)

**Responsabilidade:** Gerenciar estado da aplicação.

**Localização:** `src/store/`

**Stores:**
- `authStore` - Autenticação e usuário logado
- `itemStore` - Itens licitados
- `supplierStore` - Fornecedores
- `stockStore` - Estoque
- `requisitionStore` - Requisições
- `supplyOrderStore` - Ordens de fornecimento
- `uiStore` - Estado da UI (sidebar, loading, etc.)

**Princípio:** Apenas estado. Sem regras de negócio.

### 6. Presentation (UI)

**Responsabilidade:** Renderizar telas e capturar interações do usuário.

**Localização:** `src/presentation/`

**Princípio:**
- ✅ Exibir dados
- ✅ Capturar inputs
- ✅ Disparar ações (use cases)
- ❌ Sem regras de negócio
- ❌ Sem validações complexas
- ❌ Sem conversão de dados da API

## 🔐 Perfis de Usuário

### ADMINISTRADOR (MASTER)
- Gerenciar usuários
- Gerenciar itens licitados
- Gerenciar fornecedores
- Controlar estoque
- Aprovar/reprovar requisições
- Gerar ordens de fornecimento
- Visualizar relatórios
- Ver histórico completo

### USUÁRIO COMUM (UNIDADE)
- Criar requisições
- Ver apenas suas próprias requisições
- Ver saldo disponível
- Acompanhar status

**Importante:** O perfil é definido pelo BACKEND. O frontend apenas respeita.

## 🔄 Fluxo de Dados

```
UI → Use Case → Gateway → API
                    ↓
                 Adapter
                    ↓
                 Domain Entity
                    ↓
                  Store
                    ↓
                   UI
```

## 📝 Exemplo Completo de Fluxo

### Criar Requisição (USER)

1. **UI** - Usuário preenche formulário e clica em "Criar"
2. **Use Case** - `CreateRequisitionUseCase.execute()`
   - Valida campos obrigatórios
   - Verifica se itens estão ativos
   - Verifica estoque disponível
3. **Gateway** - `requisitionGateway.create()`
   - Faz POST para `/api/requisitions`
4. **Adapter** - `RequisitionAdapter.toDomain()`
   - Normaliza resposta da API
   - Valida estrutura
5. **Store** - `requisitionStore.addRequisition()`
   - Atualiza estado global
6. **UI** - Exibe mensagem de sucesso

### Aprovar Requisição (ADMIN)

1. **UI** - Admin clica em "Aprovar"
2. **Use Case** - `ApproveRequisitionUseCase.execute()`
   - Valida se requisição está pendente
   - Aprova requisição
   - Gera ordem de fornecimento automaticamente
   - Atualiza estoque
3. **Gateway** - Múltiplas chamadas
   - `requisitionGateway.approve()`
   - `supplyOrderGateway.generate()`
4. **Adapters** - Normalizam respostas
5. **Store** - Atualiza múltiplos stores
6. **UI** - Exibe sucesso e ordem gerada

## 🚀 Como Executar

1. Clone o repositório
2. Copie `.env.example` para `.env`
3. Configure `VITE_API_BASE_URL`
4. Instale dependências: `npm install`
5. Execute: `npm run dev`

## 🧪 Próximos Passos

- [ ] Implementar telas de cadastro (Itens, Fornecedores, Usuários)
- [ ] Implementar tela de controle de estoque
- [ ] Implementar tela de requisições
- [ ] Implementar tela de aprovações
- [ ] Implementar tela de ordens de fornecimento
- [ ] Implementar tela de relatórios
- [ ] Adicionar testes unitários
- [ ] Adicionar testes de integração

