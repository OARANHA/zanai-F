# Como Usar esta Interface com FlowiseAI

## Visão Rápida

Esta interface customizada foi desenvolvida para trabalhar como um frontend moderno para o FlowiseAI. Ela não substitui o FlowiseAI original, mas sim oferece uma interface alternativa e aprimorada para interagir com ele.

## Arquitetura da Solução

```
Interface Customizada (Next.js) ←→ API do FlowiseAI ←→ Banco de Dados
```

## Configuração Inicial

### 1. Pré-requisitos
- FlowiseAI instalado e funcionando
- Acesso à API do FlowiseAI
- Node.js 18+ para rodar esta interface

### 2. Configuração da Conexão
Você precisa configurar a interface para se conectar ao seu servidor FlowiseAI:

```javascript
// No arquivo de configuração
const FLOWISE_API_URL = 'http://localhost:3000' // URL do seu FlowiseAI
const FLOWISE_API_KEY = 'sua-chave-de-api' // Se necessário
```

## Funcionalidades e Integração

### 1. Dashboard
- **O que faz**: Exibe estatísticas do seu FlowiseAI
- **Como funciona**: Consome as APIs de estatísticas do FlowiseAI
- **Dados mostrados**:
  - Total de chatflows (busca da API `/api/v1/chatflows`)
  - Conversas ativas (API `/api/v1/chat-messages`)
  - Documentos processados (API `/api/v1/documents`)
  - Performance do sistema

### 2. Gestão de Chatflows
- **Criação**: Interface para criar novos chatflows via API
- **Edição**: Modifica chatflows existentes
- **Execução**: Testa chatflows através da interface de chat
- **Integração**: Usa as APIs REST do FlowiseAI

#### Endpoints Principais Utilizados:
```bash
GET    /api/v1/chatflows          # Listar chatflows
POST   /api/v1/chatflows          # Criar chatflow
PUT    /api/v1/chatflows/:id      # Atualizar chatflow
DELETE /api/v1/chatflows/:id      # Excluir chatflow
POST   /api/v1/chatflows/test     # Testar chatflow
```

### 3. Canvas Visual
- **O que é**: Editor visual baseado em ReactFlow
- **Como integra**: Converte o fluxo visual para o formato do FlowiseAI
- **Funcionamento**:
  1. Você cria o fluxo visualmente
  2. A interface converte para o formato JSON do FlowiseAI
  3. Envia para a API do FlowiseAI
  4. O FlowiseAI processa e executa o fluxo

### 4. Interface de Chat
- **Conversação**: Interface moderna para conversar com seus chatflows
- **Integração**: Usa a API de predição do FlowiseAI
- **Endpoint**: `POST /api/v1/prediction/{chatflowId}`

#### Exemplo de Uso:
```javascript
// Quando você envia uma mensagem
const response = await fetch('/api/v1/prediction/seu-chatflow-id', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer sua-api-key'
  },
  body: JSON.stringify({
    question: 'Sua pergunta aqui',
    overrideConfig: {
      // Configurações opcionais
    }
  })
});
```

## Configuração Passo a Passo

### Passo 1: Instalar o FlowiseAI
```bash
# Clone o repositório do FlowiseAI
git clone https://github.com/FlowiseAI/Flowise.git

# Instale as dependências
cd Flowise
npm install

# Inicie o servidor
npm start
```

### Passo 2: Configurar esta Interface
```bash
# Navegue para o diretório desta interface
cd /caminho/desta/interface

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Edite o .env com suas configurações
NEXT_PUBLIC_FLOWISE_URL=http://localhost:3000
NEXT_PUBLIC_FLOWISE_API_KEY=sua-chave-aqui
```

### Passo 3: Iniciar a Interface
```bash
# Inicie o servidor de desenvolvimento
npm run dev

# Acesse no navegador
http://localhost:3001
```

## Fluxo de Trabalho Típico

### 1. Criar um Chatflow
1. Acesse o dashboard e clique em "New Chatflow"
2. Preencha o formulário (nome, descrição, etc.)
3. A interface enviará para: `POST /api/v1/chatflows`
4. O FlowiseAI criará o chatflow e retornará o ID

### 2. Construir o Fluxo no Canvas
1. Vá para a seção "Canvas"
2. Arraste e solte nós para criar seu fluxo
3. Configure cada nó com as credenciais necessárias
4. Salve o fluxo (envia para o FlowiseAI)

### 3. Testar o Chatflow
1. Na lista de chatflows, clique no botão de play
2. A interface de chat abrirá
3. Envie mensagens para testar
4. As mensagens são enviadas para: `POST /api/v1/prediction/{id}`

### 4. Monitorar Performance
1. Acesse a seção "Analytics"
2. Veja as estatísticas de uso
3. Monitore tempos de resposta
4. Analise o feedback dos usuários

## Integrações Principais

### 1. Autenticação
```javascript
// Seu FlowiseAI requer autenticação
const config = {
  headers: {
    'Authorization': `Bearer ${process.env.FLOWISE_API_KEY}`
  }
};
```

### 2. Upload de Documentos
```javascript
// Para fazer upload de documentos
const formData = new FormData();
formData.append('file', arquivo);
formData.append('chatflowId', id);

await fetch('/api/v1/documents/upload', {
  method: 'POST',
  body: formData
});
```

### 3. Webhooks (Opcional)
```javascript
// Para receber notificações do FlowiseAI
app.post('/webhook/flowise', (req, res) => {
  // Processar eventos do FlowiseAI
  console.log('Evento recebido:', req.body);
  res.status(200).end();
});
```

## Boas Práticas

### 1. Segurança
- Nunca exponha suas API keys no frontend
- Use variáveis de ambiente para configurações sensíveis
- Implemente rate limiting
- Valide todas as entradas de dados

### 2. Performance
- Implemente cache para respostas frequentes
- Use streaming para respostas longas
- Otimize o tamanho dos payloads
- Monitore o tempo de resposta

### 3. Manutenção
- Mantenha ambas as aplicações atualizadas
- Faça backup regular das configurações
- Monitore os logs de erros
- Teste novas versões em ambiente de staging

## Solução de Problemas

### Problemas Comuns

#### 1. Erro de Conexão
```
Error: Failed to connect to FlowiseAI API
```
**Solução**:
- Verifique se o FlowiseAI está rodando
- Confirme a URL e porta corretas
- Teste a conexão com curl:
```bash
curl http://localhost:3000/api/v1/chatflows
```

#### 2. Erro de Autenticação
```
Error: Invalid API key
```
**Solução**:
- Verifique se a API key está correta
- Confirme se o header Authorization está sendo enviado
- Teste a key diretamente:
```bash
curl -H "Authorization: Bearer sua-key" http://localhost:3000/api/v1/chatflows
```

#### 3. Chatflow Não Funciona
```
Error: Chatflow execution failed
```
**Solução**:
- Verifique a configuração dos nós
- Confira as credenciais dos serviços
- Teste o chatflow diretamente no FlowiseAI original
- Verifique os logs do servidor FlowiseAI

### Debugging

#### 1. Habilitar Logs
```javascript
// No arquivo de configuração
module.exports = {
  // ...
  logging: true,
  logLevel: 'debug'
};
```

#### 2. Testar APIs Manualmente
```bash
# Testar listagem de chatflows
curl -X GET http://localhost:3000/api/v1/chatflows

# Testar criação de chatflow
curl -X POST http://localhost:3000/api/v1/chatflows \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "template": "basic"}'

# Testar predição
curl -X POST http://localhost:3000/api/v1/prediction/test-id \
  -H "Content-Type: application/json" \
  -d '{"question": "Hello"}'
```

## Personalização

### 1. Temas e Cores
```css
/* No arquivo globals.css */
:root {
  --primary: #3b82f6;
  --secondary: #64748b;
  /* ... outras variáveis */
}
```

### 2. Adicionar Novas Funcionalidades
```javascript
// Exemplo: Adicionar integração com Slack
const slackIntegration = {
  name: 'Slack',
  icon: SlackIcon,
  handler: async (message) => {
    // Lógica de integração
  }
};
```

### 3. Customizar o Canvas
```javascript
// Adicionar novos tipos de nós
const customNodes = {
  'custom-node': {
    component: CustomNodeComponent,
    properties: customNodeProperties
  }
};
```

## Escalabilidade

### 1. Múltiplas Instâncias
- Use load balancing para múltiplas instâncias do FlowiseAI
- Implemente cache distribuído
- Use filas para processamento assíncrono

### 2. Performance
- Implemente CDN para assets estáticos
- Use server-side rendering para páginas críticas
- Otimize o tamanho dos bundles

### 3. Monitoramento
- Configure health checks
- Monitore métricas de performance
- Configure alertas automáticos

## Conclusão

Esta interface customizada oferece uma maneira moderna e eficiente de interagir com o FlowiseAI. Ela não substitui o sistema original, mas sim complementa com uma experiência de usuário aprimorada, design responsivo e funcionalidades adicionais.

Para aproveitar ao máximo esta solução:

1. Mantenha ambos os sistemas atualizados
2. Siga as boas práticas de segurança
3. Monitore a performance regularmente
4. Personalize conforme suas necessidades
5. Contribua com melhorias para a comunidade

Esta combinação oferece o poder do FlowiseAI com a usabilidade de uma interface moderna, criando uma solução completa para construção e gerenciamento de chatbots baseados em IA.