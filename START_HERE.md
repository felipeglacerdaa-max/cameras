# 🎯 START HERE - Comece por aqui!

## ⚡ 5 Minutos para Começar

```bash
# 1. Instale dependências
npm install

# 2. Configure ambiente
cp .env.local.example .env.local
# → Edite .env.local com credenciais Supabase

# 3. Execute SQL no Supabase Dashboard
# → Copie todo conteúdo de supabase-schema.sql
# → Supabase → SQL Editor → RUN

# 4. Inicie servidor
npm run dev

# 5. Abra navegador
# http://localhost:3000/auth
```

---

## 📚 Qual Documentação Você Precisa?

| Situação | Documento |
|----------|-----------|
| **Quero começar rápido** | [GUIA_RAPIDO.md](./GUIA_RAPIDO.md) (10 min) |
| **Preciso de setup detalhado** | [INSTALLATION.md](./INSTALLATION.md) (30 min) |
| **Entender a arquitetura** | [README.md](./README.md) |
| **Usar a API** | [API.md](./API.md) |
| **Configurar banco de dados** | [supabase-schema.sql](./supabase-schema.sql) |

---

## 🛠️ Scripts Disponíveis

```bash
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Build para produção
npm start            # Inicia servidor de produção
npm run lint         # Verifica código com ESLint
npm run type-check   # Verifica tipos TypeScript
npm run format       # Formata código com Prettier
```

---

## 🎨 Estrutura de Pastas

```
src/
├── app/              # Páginas e API routes
├── components/       # Componentes React
├── lib/              # Funções utilitárias
├── providers/        # Context providers
├── styles/           # CSS global
└── types/            # Definições TypeScript
```

---

## 🔑 Variáveis de Ambiente

Crie arquivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

---

## ✅ Checklist de Setup

- [ ] Node.js 18+ instalado
- [ ] npm install executado
- [ ] .env.local configurado
- [ ] SQL executado no Supabase
- [ ] Bucket `camera-images` criado
- [ ] Usuário criado em Authentication
- [ ] npm run dev funciona
- [ ] Login em /auth funciona
- [ ] Primeira câmera adicionada

---

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Railway
Push para GitHub → Connect Railway → Deploy

### Render
Mesmo que Railway - integração via GitHub

---

## 📞 Problemas?

1. **"Module not found"** → `npm install` novamente
2. **Conexão Supabase falha** → Verifique .env.local
3. **Login não funciona** → Verifique usuário no Supabase Auth
4. **Câmeras não aparecem** → Executar SQL novamente

Veja [TROUBLESHOOTING.md](../cameras/TROUBLESHOOTING.md) para mais soluções.

---

## 🎯 Começar Agora

1. Leia [GUIA_RAPIDO.md](./GUIA_RAPIDO.md) (5 min)
2. Siga os passos
3. `npm run dev`
4. Acesse http://localhost:3000/auth

**Pronto!** 🎉

---

Made with ❤️ using Next.js + Supabase
