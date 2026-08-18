# Test Directory Structure

Este diretório contém todos os testes de integração e e2e do projeto web.

## Estrutura

```
test/
├── helpers/              # Utilitários compartilhados para testes
│   ├── test-utils.jsx   # Custom render e utilidades de teste
│   └── mocks.js         # Mocks e handlers para testes
├── integration/         # Testes de integração das funcionalidades
│   ├── login-form.test.jsx        # Testes do formulário de login
│   ├── social-login.test.jsx      # Testes de autenticação social
│   ├── signup-navigation.test.jsx # Testes de navegação para signup
│   └── app-shell.test.jsx         # Testes do layout e shell da app
└── setup.js             # Configuração global de testes
```

## Convenções

### Nomenclatura

- **Testes de integração**: `[funcionalidade].test.jsx`
- **Helpers**: nomes descritivos (ex: `test-utils.jsx`)
- **Mocks**: `mocks.js`

### Organização

- **Testes de componentes unitários**: `/src/components/[tipo]/[Component].test.jsx`
- **Testes de integração/fluxo**: `/test/integration/[funcionalidade].test.jsx`
- **Helpers e utilidades**: `/test/helpers/[utility].js`

## Executar Testes

```bash
# Todos os testes (uma vez)
npm test

# Testes em modo watch
npm run test:watch

# Testes com cobertura
npm run test:coverage

# Testes de um arquivo específico
npm test -- login-form.test.jsx
```

## Cobertura Atual

- ✅ **App Shell**: Layout base, estrutura visual, tema dark
- ✅ **Form Login**: Campos, validação de entrada, checkbox remember-me
- ✅ **Social Auth**: Botões sociais (GitHub, Gmail), acessibilidade
- ✅ **Signup Navigation**: CTA de cadastro, navegação

## Adicionando Novos Testes

1. Crie o arquivo em `test/integration/[funcionalidade].test.jsx`
2. Importe `render`, `screen` e `userEvent` do `@testing-library/react`
3. Use a função customizada `render` de `test/helpers/test-utils.jsx` se precisar de providers
4. Siga o padrão: descrever → renderizar → agir → asserção

## Recursos

- **Vitest**: Test runner (@vitejs/plugin-react)
- **@testing-library/react**: Queries e utilidades de teste
- **@testing-library/user-event**: Simulação de interações do usuário
- **jsdom**: Simulação de DOM
