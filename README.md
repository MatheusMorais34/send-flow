# ⚡ SendFlow - Modern Messaging System

SendFlow é uma plataforma premium de automação e disparos de mensagens via WhatsApp, integrada com a **Evolution API**. O sistema foi desenhado para oferecer uma experiência de usuário de alto nível, com foco em performance, agendamentos precisos e isolamento de dados por usuário.

## 🚀 Como Testar o Projeto

Para garantir que a integração com a **Evolution API** funcione corretamente (especialmente se a sua API estiver em `http`), siga os passos abaixo:

### 1. Requisitos Próximos
- Node.js instalado.
- Acesso ao servidor da Evolution API.

### 2. Rodando Localmente
1. Clone o repositório.
2. Instale as dependências: `npm install`.
3. Inicie o servidor de desenvolvimento: `npm run dev`.
4. Acesse `http://localhost:5173`.

> **Nota Importante:** Ao rodar localmente, o navegador permite requisições para APIs `http`. Em produção (Firebase Hosting), o navegador bloqueia conexões inseguras (Mixed Content), por isso o teste local é recomendado para servidores sem SSL.

### 3. Fluxo de Teste Ideal
1. **Novo Cadastro**: Vá na tela de registro e crie uma nova conta.
2. **Criação Automática**: No momento do cadastro, o SendFlow cria automaticamente uma instância (Canal) exclusiva para você na Evolution API.
3. **Conexão**: Vá na tela de **Conexões**, clique em "Gerar QR Code" e escaneie com seu WhatsApp.
4. **Disparos**: Vá na tela de **Mensagens**, selecione seus contatos e faça um disparo real ou agende para um horário futuro.

## 🛠️ Tecnologias Utilizadas
- **Frontend**: React + TypeScript + Vite.
- **Backend/DB**: Firebase Firestore + Firebase Auth.
- **Integração**: Evolution API (WhatsApp Baileys).
- **Estilização**: CSS Vanilla (Design Moderno & Glassmorphism).

## 📌 Funcionalidades Principais
- **Multi-tenancy**: Isolamento total de dados entre usuários através de `userId`.
- **Agendamento Inteligente**: Uso de `setTimeout` preciso e rastreamento de IDs para evitar disparos duplicados.
- **Sincronização em Tempo Real**: Feedback visual instantâneo de status e QR Code.
- **Filtros Automáticos**: Adição automática do prefixo `55` nos contatos e tratamento de números.
