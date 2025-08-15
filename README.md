# Interface Customizada para FlowiseAI

Uma interface moderna e responsiva construída com Next.js 15, TypeScript, Tailwind CSS e shadcn/ui para trabalhar com o FlowiseAI.

## 📸 Screenshots

### Dashboard Moderno
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard+Moderno+com+Estatísticas+em+Tempo+Real)

### Canvas Visual
![Canvas](https://via.placeholder.com/800x400?text=Editor+Visual+de+Workflows+com+ReactFlow)

### Interface de Chat
![Chat](https://via.placeholder.com/800x400?text=Interface+de+Chat+Moderna+e+Responsiva)

## ✨ Funcionalidades

### 🎨 Design Moderno
- **Interface Intuitiva**: Design limpo e profissional
- **Totalmente Responsiva**: Funciona perfeitamente em desktop, tablet e mobile
- **Modo Escuro**: Suporte completo para temas claro e escuro
- **Componentes shadcn/ui**: Utiliza componentes modernos e acessíveis

### 📊 Dashboard Completo
- **Estatísticas em Tempo Real**: Monitoramento de chatflows, conversas e documentos
- **Visão Geral**: Cards informativos com métricas importantes
- **Atividades Recentes**: Lista dos chatflows mais recentes
- **Ações Rápidas**: Acesso rápido às funcionalidades principais

### 🎨 Canvas Visual (Editor de Workflows)
- **Editor Baseado em ReactFlow**: Interface visual arrastar-e-soltar
- **Nós Pré-configurados**: Componentes prontos para uso
- **Conexões Visuais**: Conecte nós facilmente
- **Preview em Tempo Real**: Veja as alterações instantaneamente

### 💬 Interface de Chat Avançada
- **Conversas em Tempo Real**: Chat streaming com respostas rápidas
- **Histórico Completo**: Acompanhe todo o histórico de conversas
- **Sistema de Feedback**: Avalie as respostas com 👍/👎
- **Upload de Arquivos**: Anexe documentos para análise

### ⚙️ Configurações Abrangentes
- **Configurações de AI**: Modelos, API keys, parâmetros
- **Gestão de Usuários**: Controle de acesso e permissões
- **Integrações**: Conexão com serviços externos
- **Personalização**: Adapte a interface às suas necessidades

## 🚀 Tecnologias Utilizadas

- **Next.js 15**: Framework React com renderização no lado do servidor
- **TypeScript**: Tipagem estática para maior segurança
- **Tailwind CSS**: Framework CSS utilitário para design rápido
- **shadcn/ui**: Componentes UI modernos e acessíveis
- **ReactFlow**: Biblioteca para construção de editores visuais
- **Lucide React**: Ícones bonitos e consistentes
- **Radix UI**: Componentes acessíveis e customizáveis

## 📋 Pré-requisitos

- Node.js 18 ou superior
- npm, yarn, pnpm ou bun
- FlowiseAI rodando (para integração completa)

## 🛠️ Instalação

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/flowiseai-custom-interface.git
cd flowiseai-custom-interface
```

### 2. Instalar Dependências

```bash
npm install
# ou
yarn install
# ou
pnpm install
# ou
bun install
```

### 3. Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas configurações:

```env
# URL do seu servidor FlowiseAI
NEXT_PUBLIC_FLOWISE_URL=http://localhost:3000

# API Key do FlowiseAI (se necessário)
NEXT_PUBLIC_FLOWISE_API_KEY=sua-chave-de-api

# Outras configurações opcionais
NEXT_PUBLIC_APP_NAME=FlowiseAI Custom Interface
NEXT_PUBLIC_THEME=dark
```

### 4. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

Acesse [http://localhost:3000](http://localhost:3000) para ver a aplicação.

## 🎯 Como Usar com FlowiseAI

Esta interface foi projetada para funcionar como um frontend aprimorado para o FlowiseAI existente.

### Arquitetura

```
Interface Customizada → API do FlowiseAI → Banco de Dados
```

### Configuração do FlowiseAI

1. **Instale o FlowiseAI**:
```bash
git clone https://github.com/FlowiseAI/Flowise.git
cd Flowise
npm install
npm start
```

2. **Configure a Conexão**:
   - Certifique-se de que o FlowiseAI está acessível na URL configurada
   - Se necessário, configure autenticação por API key
   - Verifique as permissões de acesso

### Principais Endpoints Utilizados

```bash
# Listar chatflows
GET /api/v1/chatflows

# Criar chatflow
POST /api/v1/chatflows

# Atualizar chatflow
PUT /api/v1/chatflows/:id

# Excluir chatflow
DELETE /api/v1/chatflows/:id

# Executar predição
POST /api/v1/prediction/:id

# Upload de documentos
POST /api/v1/documents/upload
```

## 📚 Documentação

- [Manual Completo](./MANUAL_USO_FLOWISEAI.md) - Documentação detalhada em português
- [Guia de Integração](./COMO_USAR_COM_FLOWISE.md) - Como integrar com FlowiseAI
- [Guia Rápido](./GUIA_RAPIDO.md) - Início rápido em 5 minutos

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Páginas da aplicação
│   ├── page.tsx           # Dashboard principal
│   ├── chatflows/         # Gestão de chatflows
│   ├── canvas/           # Editor visual
│   ├── chat/             # Interface de chat
│   ├── settings/         # Configurações
│   └── layout.tsx        # Layout principal
├── components/            # Componentes React
│   ├── layout/           # Layout (header, sidebar)
│   ├── dashboard/        # Componentes do dashboard
│   ├── canvas/           # Componentes do canvas
│   ├── chat/             # Componentes de chat
│   ├── settings/         # Componentes de configurações
│   └── ui/               # Componentes shadcn/ui
├── hooks/                # Hooks personalizados
├── lib/                  # Utilitários e configurações
└── styles/               # Estilos globais
```

## 🎨 Personalização

### Temas e Cores

Modifique as cores no arquivo `src/app/globals.css`:

```css
:root {
  --primary: #3b82f6;
  --secondary: #64748b;
  --accent: #f1f5f9;
  /* ... outras variáveis */
}
```

### Logo e Branding

Substitua os logos na pasta `public/`:

- `logo.svg` - Logo principal
- `favicon.ico` - Ícone do site

### Adicionar Novas Páginas

1. Crie uma nova pasta em `src/app/`
2. Adicione o arquivo `page.tsx`
3. Atualize o menu em `src/components/layout/sidebar.tsx`

## 🔧 Desenvolvimento

### Scripts Disponíveis

```bash
npm run dev          # Iniciar servidor de desenvolvimento
npm run build        # Construir para produção
npm run start        # Iniciar servidor de produção
npm run lint         # Executar ESLint
npm run type-check   # Verificar tipos TypeScript
```

### Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|---------|
| `NEXT_PUBLIC_FLOWISE_URL` | URL do servidor FlowiseAI | `http://localhost:3000` |
| `NEXT_PUBLIC_FLOWISE_API_KEY` | API key para autenticação | - |
| `NEXT_PUBLIC_APP_NAME` | Nome da aplicação | `FlowiseAI` |
| `NEXT_PUBLIC_THEME` | Tema padrão | `light` |

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Faça deploy automático

```bash
# Build para produção
npm run build

# Iniciar produção
npm start
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

### Outras Plataformas

- **Netlify**: Funciona bem com Next.js
- **Railway**: Suporte completo a Node.js
- **Digital Ocean**: App Platform ou Droplet
- **AWS**: Elastic Beanstalk ou ECS

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

### Desenvolvimento Local

```bash
# Clonar o fork
git clone https://github.com/seu-usuario/flowiseai-custom-interface.git
cd flowiseai-custom-interface

# Instalar dependências
npm install

# Configurar environment variables
cp .env.example .env.local

# Iniciar desenvolvimento
npm run dev
```

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- [FlowiseAI](https://github.com/FlowiseAI/Flowise) - Poderosa plataforma de IA
- [Next.js](https://nextjs.org/) - Framework React incrível
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI maravilhosos
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário
- [ReactFlow](https://reactflow.dev/) - Biblioteca para construção de editores visuais

## 📞 Suporte

- 📧 Email: suporte@exemplo.com
- 💬 Discord: [Servidor de Discord](https://discord.gg/exemplo)
- 🐛 Issues: [GitHub Issues](https://github.com/seu-usuario/flowiseai-custom-interface/issues)
- 📖 Docs: [Documentação](https://docs.exemplo.com)

## 🎯 Roadmap

- [ ] Integração com mais provedores de IA
- [ ] Sistema de usuários e permissões avançado
- [ ] Exportação/importação de workflows
- [ ] Versão mobile nativa
- [ ] Analytics avançado com gráficos
- [ ] Sistema de templates pré-configurados
- [ ] Integração com webhooks
- [ ] Suporte a múltiplos idiomas

---

⭐ Se este projeto foi útil para você, por favor considere dar uma estrela no GitHub!