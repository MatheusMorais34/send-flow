# ⚡ SendFlow - Modern Messaging System

SendFlow é uma plataforma premium de automação e disparos de mensagens via WhatsApp, integrada com a **Evolution API**. O sistema foi desenhado para oferecer uma experiência de usuário de alto nível, com foco em performance, agendamentos precisos e isolamento de dados por usuário.

## 🚀 Guia de Testes e Ambientes

Para uma experiência de teste completa, entenda a diferença entre os ambientes:

### 🌐 Ambiente de Produção (Firebase Hosting)
**O que testar aqui:**
- **Cadastro e Login**: Fluxo completo de autenticação.
- **CRUD de Contatos**: Criar, editar e excluir contatos (dados salvos no Firestore).
- **Dashboard**: Visualização de métricas em tempo real.
- **Interface e Navegação**: Experiência de UI/UX premium.

> **Limitação:** Como o Firebase Hosting exige HTTPS, se a sua Evolution API for `http`, o navegador bloqueará o **disparo real de mensagens** e a **geração de QR Code** nesta URL devido ao bloqueio de *Mixed Content*.

---

### 💻 Ambiente Local (Recomendado para Disparos)
**O que testar aqui:**
- **Conexão com WhatsApp**: Gerar QR Code e parear instância.
- **Disparos Reais**: Envio de mensagens individuais e em massa.
- **Agendamentos**: Testar o motor de agendamento com feedback visual.

**Como rodar localmente:**
1. Instale as dependências: `npm install`.
2. Inicie o servidor: `npm run dev`.
3. Acesse `http://localhost:5173`.

---

## 🏗️ Fluxo da Evolution API
O SendFlow automatiza o gerenciamento da Evolution API:
1. **Registro**: Ao criar uma conta nova no SendFlow, o sistema cria automaticamente uma instância (Canal) na Evolution API vinculada ao seu usuário.
2. **Instância Única**: Cada usuário possui sua própria instância, garantindo privacidade e organização.

## 🛠️ Tecnologias Utilizadas
- **Frontend**: React + TypeScript + Vite.
- **Backend/DB**: Firebase Firestore + Firebase Auth.
- **Integração**: Evolution API (WhatsApp Baileys).
- **Estilização**: CSS Vanilla (Design Moderno & Glassmorphism).

---
Desenvolvido para oferecer a melhor experiência em automação de mensagens.
