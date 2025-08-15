# Guia Rápido - Usando a Interface com FlowiseAI

## O que é isto?

Esta é uma interface moderna para o FlowiseAI. Pense nela como um "visual melhorado" para o seu FlowiseAI existente.

## Para que serve?

- **Dashboard bonito**: Ver estatísticas do seu FlowiseAI
- **Gestão fácil**: Criar e editar chatflows com interface amigável
- **Canvas visual**: Construir workflows arrastando e soltando
- **Chat moderno**: Interface de conversa melhorada
- **Mobile friendly**: Funciona bem no celular

## Como funciona?

```
Sua Interface → API do FlowiseAI → Banco de Dados
```

A interface conversa com o FlowiseAI através de APIs. O FlowiseAI continua fazendo todo o trabalho pesado.

## Setup Rápido (5 minutos)

### 1. Tenha o FlowiseAI rodando
```bash
# Se ainda não tiver:
git clone https://github.com/FlowiseAI/Flowise.git
cd Flowise
npm install
npm start
```

### 2. Configure esta interface
```bash
# Edite o arquivo .env
NEXT_PUBLIC_FLOWISE_URL=http://localhost:3000
NEXT_PUBLIC_FLOWISE_API_KEY=sua-chave-api
```

### 3. Inicie a interface
```bash
npm run dev
```

### 4. Acesse
```
http://localhost:3001
```

## Usando no dia a dia

### Criar um Chatflow
1. Clique em "New Chatflow"
2. Dê um nome e descrição
3. Salve
4. Pronto! O chatflow foi criado no seu FlowiseAI

### Construir um Workflow
1. Vá em "Canvas"
2. Arraste os nós que precisa
3. Conecte eles
4. Configure cada nó
5. Salve
6. O workflow está no seu FlowiseAI

### Testar um Chatbot
1. Na lista de chatflows, clique no botão ▶
2. Escreva uma mensagem
3. Veja a resposta
4. Está conversando com seu FlowiseAI!

### Ver Estatísticas
1. No dashboard, veja:
   - Quantos chatflows você tem
   - Quantas conversas estão ativas
   - Quantos documentos foram processados
   - Performance do sistema

## Principais Telas

### 📊 Dashboard
- Visão geral de tudo
- Estatísticas em tempo real
- Chatflows recentes
- Ações rápidas

### 🤖 Chatflows
- Lista de todos os chatflows
- Criar, editar, excluir
- Ver status
- Executar testes

### 🎨 Canvas
- Editor visual
- Arrasta e solta nós
- Conecta componentes
- Preview em tempo real

### 💬 Chat
- Interface de conversa
- Histórico de mensagens
- Feedback (👍/👎)
- Upload de arquivos

### ⚙️ Configurações
- Configurar API do FlowiseAI
- Temas e aparência
- Usuários e permissões
- Integrações

## Dicas Úteis

### ✅ O que funciona bem
- Criar chatflows rapidamente
- Visualizar workflows complexos
- Testar chatbots de forma interativa
- Monitorar performance
- Usar no celular

### ⚠️ O que precisa de atenção
- A conexão com o FlowiseAI precisa estar ativa
- API keys precisam estar corretas
- Alguns recursos avançados podem precisar de configuração extra
- Performance depende do seu servidor FlowiseAI

### 🔧 Configurações importantes
```javascript
// No arquivo .env
NEXT_PUBLIC_FLOWISE_URL=http://seu-flowise:3000
NEXT_PUBLIC_FLOWISE_API_KEY=sua-chave-secreta
NEXT_PUBLIC_THEME=dark  // ou light
```

## Perguntas Frequentes

### ❓ "Isso substitui meu FlowiseAI?"
Não! Isso é só uma interface melhorada. Seu FlowiseAI continua rodando normalmente.

### ❓ "Posso usar com meu FlowiseAI existente?"
Sim! Basta configurar a URL e API key do seu FlowiseAI atual.

### ❓ "Funciona offline?"
Não, você precisa de conexão com o servidor FlowiseAI.

### ❓ "É seguro?"
Sim, desde que você mantenha suas API keys seguras e use HTTPS.

### ❓ "Posso personalizar?"
Sim! A interface é totalmente personalizável.

## Problemas Comuns

### "Não consigo conectar"
- Verifique se o FlowiseAI está rodando
- Confira a URL no .env
- Teste a conexão: `curl http://localhost:3000/api/v1/chatflows`

### "Chatflow não funciona"
- Verifique as configurações dos nós
- Confira as credenciais (API keys, etc.)
- Teste diretamente no FlowiseAI original

### "Interface lenta"
- Verifique a conexão de rede
- Limpe o cache do navegador
- Verifique a performance do servidor FlowiseAI

## Benefícios

### 🎯 Para usuários
- Interface mais bonita e intuitiva
- Fácil de usar no celular
- Visualização clara dos workflows
- Melhor experiência de chat

### 🛠️ Para desenvolvedores
- Código moderno e bem estruturado
- Fácil de customizar e estender
- Boas práticas de desenvolvimento
- Documentação completa

### 📈 Para negócios
- Interface profissional para clientes
- Melhor produtividade da equipe
- Monitoramento centralizado
- Escalável e mantível

## Próximos Passos

### 1. Experimente
- Crie um chatflow simples
- Teste a interface de chat
- Explore o canvas visual

### 2. Personalize
- Mude as cores e tema
- Adicione seu logo
- Configure as preferências

### 3. Integre
- Conecte com seus sistemas
- Adicione autenticação
- Configure webhooks

### 4. Monitore
- Acompanhe as estatísticas
- Monitore a performance
- Colete feedback dos usuários

## Conclusão

Esta interface é como um "upgrade visual" para seu FlowiseAI. Ela não muda como o FlowiseAI funciona por dentro, mas torna muito mais fácil e agradável de usar.

Ideal para:
- Quem quer uma interface mais moderna
- Equipes que precisam de melhor usabilidade
- Projetos que precisam de visual profissional
- Quem usa FlowiseAI no celular

Comece usando o básico e depois explore as funcionalidades avançadas conforme necessário!