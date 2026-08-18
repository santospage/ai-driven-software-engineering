# Plano da página de login

## Objetivo

Criação da tela de login seguindo o mockup visual fornecido, com layout responsivo e estrutura pensada para reaproveitamento na página de cadastro.

## Estrutura proposta

- App shell centralizado com fundo escuro e marca de fundo decorativa
- Card principal com duas colunas:
  - painel visual com imagem do banner
  - painel de autenticação com formulário e ações
- Componentes em atomic design:
  - Atoms: BrandMark, SocialIconButton
  - Molecules: FormField
  - Organisms: LoginCard

## Reuso para cadastro

- Reaproveitar o container base do auth shell
- Trocar banner por outra imagem específica
- Ajustar o conjunto de campos do formulário
- Manter a mesma composição visual de botões, divisórias e ações auxiliares

## Observações de implementação

- usar imagens fornecidas na pasta pública: github.png, gmail.png, banner-login.png
- manter estilo no dark mode com destaque verde para ações primárias
- garantir responsividade em telas menores
- validar com teste de renderização e build do Vite

## Status

### ✅ Implementação Completa

#### Componentes

- ✅ **App Shell** - Layout centralizado com fundo decorativo (círculos com "C")
- ✅ **LoginCard** - Card com duas colunas (visual + autenticação)
- ✅ **BrandMark** - Logo "code connect" com cores verde e branco
- ✅ **FormField** - Componente de campo de formulário reutilizável
- ✅ **SocialIconButton** - Botão para autenticação social

#### Funcionalidades

- ✅ Campos: Email/usuário, Senha
- ✅ Checkbox "Lembrar-me"
- ✅ Botão "Esqueci a senha"
- ✅ Autenticação social: GitHub e Gmail
- ✅ Link "Crie seu cadastro"
- ✅ Banner promocional com brand mark

#### Estilo & Responsividade

- ✅ Dark mode com tema verde primário (#66f7b0)
- ✅ Responsivo: 2 colunas (desktop) → 1 coluna (móvel < 860px)
- ✅ Imagens integradas: github.png, gmail.png, banner-login.png
- ✅ Acessibilidade: ARIA labels e estrutura semântica

#### Testes

- ✅ **9 arquivos de teste** com 53 testes total
- ✅ **Testes Unitários** (5 arquivos em `src/components/`):
  - BrandMark: 3 testes
  - SocialIconButton: 6 testes
  - FormField: 7 testes
  - LoginCard: 12 testes
  - App: 1 teste
- ✅ **Testes de Integração** (4 arquivos em `test/integration/`):
  - Login Form Flow: 6 testes (campos, interações)
  - Social Authentication: 6 testes (botões sociais, acessibilidade)
  - Signup Navigation: 5 testes (CTA, links)
  - App Shell: 7 testes (layout, visual, tema)

#### Infraestrutura de Testes

- ✅ Pasta `test/` com estrutura profissional
  - `helpers/test-utils.jsx` - Custom render function
  - `helpers/mocks.js` - Mocks e handlers
  - `setup.js` - Configuração global (cleanup, mocks)
  - `README.md` - Documentação e convenções
- ✅ Vitest integrado com jsdom
- ✅ @testing-library/react e @testing-library/user-event

#### Validações

- ✅ Lint: sem avisos (oxlint)
- ✅ Build: Vite compilando com sucesso
- ✅ Testes: 53/53 passando
- ✅ Cobertura: formulários, interações, acessibilidade, layout

### 🚀 Pronto para Próximas Fases

#### Preparação para Signup

- ✅ Container base `auth-shell` reutilizável
- ✅ Componentes de formulário desacoplados
- ✅ Sistema de testes escalável para novos fluxos
- ✅ Estrutura de componentes mantém padrão atomic design

#### Próximos Passos Sugeridos

1. Implementar tela de cadastro (signup) usando LoginCard como base
2. Adicionar integração com backend (login/signup endpoints)
3. Implementar gerenciamento de estado (contexto ou Redux)
4. Adicionar testes e2e com Playwright
5. Implementar reset de senha (forgot password)
