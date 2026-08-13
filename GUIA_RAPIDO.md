# ⚡ Guia Rápido - 10 Minutos

## 📋 Checklist

### 1. Instalar Node.js (se não tiver)
- [ ] Baixe em https://nodejs.org
- [ ] Escolha LTS (recomendado)
- [ ] Instale normalmente

### 2. Clonar e Instalar (3 min)
```bash
cd cameras-nextjs
npm install
```

### 3. Configurar Supabase (3 min)
```bash
cp .env.local.example .env.local
```

Editar `.env.local` com:
- `NEXT_PUBLIC_SUPABASE_URL` - de Supabase Settings → API
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - de Supabase Settings → API

### 4. Executar SQL (2 min)
- Supabase Dashboard → SQL Editor
- Copiar todo conteúdo de `supabase-schema.sql`
- Colar na query do Supabase
- Clique RUN

### 5. Criar Bucket (1 min)
- Supabase → Storage
- "Create new bucket"
- Nome: `camera-images`
- Marque "Public bucket"

### 6. Criar User (1 min)
- Supabase → Authentication
- "Invite user"
- Seu email
- Aceite convite por email

## 🚀 Iniciar

```bash
npm run dev
```

Abra: http://localhost:3000/auth

## 🎯 Funcionalidades

| Recurso | Descrição |
|---------|-----------|
| 🎥 Dashboard | Visualize todas as câmeras em um grid responsivo |
| ➕ Adicionar | Clique "Nova Câmera" e preencha os dados |
| ✏️ Editar | Clique em "Edit" na câmera |
| 🗑️ Deletar | Clique em "Delete" na câmera |
| 🔍 Buscar | Procure por nome, serial ou MAC |
| 📊 Filtros | Filter por setor, status ou movimento |
| 📊 Estatísticas | Veja total, online, offline, com detecção |
| 📤 CSV | Exporte dados em CSV (em desenvolvimento) |

## 🎨 Customizações

### Mudar Cores
Editar `src/styles/globals.css`:
```css
:root {
  --color-primary: 59 130 246;  /* Mude aqui */
  --color-accent: 139 92 246;   /* E aqui */
}
```

### Adicionar Mais Câmeras
```
Nome: Pode ser qualquer coisa
Serial: Número único da câmera
MAC: 00:11:22:33:44:55
IP: 192.168.1.100
Setor: Entrada, Saída, Garagem, etc
Modelo: Opcional
URL: Opcional (RTSP, HTTP, etc)
Obs: Suas notas
```

## 🐛 Problemas Comuns

### "Erro ao fazer login"
- [ ] Supabase criado?
- [ ] Email do usuário convidado?
- [ ] Aceitou convite do email?

### "Câmeras em branco"
- [ ] Recarregue a página
- [ ] SQL foi executado?
- [ ] User criado no Supabase?

### "npm: command not found"
- [ ] Instale Node.js
- [ ] Reinicie o terminal

## 📚 Próximos Passos

1. **Adicione câmeras** - Clique em "Nova Câmera"
2. **Configure setores** - Organize por área
3. **Habilite detecção** - Marque "Detectar movimento"
4. **Customize cores** - Edite `globals.css`
5. **Faça deploy** - Deploy em Vercel

## 🚀 Deploy (Vercel)

```bash
npm install -g vercel
vercel
```

Siga as instruções. Pronto!

## 📞 Suporte

- Documentação: Veja pasta `docs/`
- Erros: Verifique console (F12)
- Email: Abra issue no GitHub

---

**✅ Pronto para usar! 🎉**
