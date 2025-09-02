# TOP API Gateway

API Gateway para sistema de microserviços TOP utilizando NestJS e Clean Architecture.

## Instalação

```bash
npm install
```

## Execução

### Desenvolvimento
```bash
npm run start:dev
```

### Produção
```bash
npm run build
npm start
```

## Testes

### Todos os testes
```bash
npm test
```

### Testes com cobertura
```bash
npm run test:cov
```

### Testes E2E
```bash
npm run test:e2e
```

## Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e configure as variáveis:

- `PORT`: Porta do gateway (padrão: 3000)
- `USERS_SERVICE_HOST`: Host do microserviço de usuários
- `USERS_SERVICE_PORT`: Porta do microserviço de usuários
- `FINANCE_SERVICE_HOST`: Host do microserviço de finanças
- `FINANCE_SERVICE_PORT`: Porta do microserviço de finanças

## Arquitetura

Este projeto segue os princípios da Clean Architecture:

- **Domain**: Entidades e casos de uso
- **Data**: Implementação dos casos de uso e protocolos
- **Infra**: Gateways TCP para comunicação com microserviços
- **Presentation**: Controllers e adaptadores
- **Main**: Configurações e factories

## Endpoints

### Usuários
- `POST /api/users` - Criar usuário
- `GET /api/users` - Listar usuários
- `GET /api/users/:id` - Buscar usuário por ID
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Deletar usuário

### Finanças
- `POST /api/finance` - Criar entrada financeira
- `GET /api/finance` - Listar entradas financeiras
- `GET /api/finance?userId=:id` - Listar por usuário