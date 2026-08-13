# 🎯 Guia de Início Rápido - 5 Minutos

## ⚡ Setup Expresso

### Passo 1: Supabase (1 min)
```
1. Vá para supabase.com
2. Clique "Start your project"
3. Login com Google/GitHub
4. Create Organization → Create Project
5. Anote 2 coisas:
   • Project URL (Settings > API)
   • Anon Key (Settings > API)
```

### Passo 2: Executar SQL (1 min)
```
1. No Supabase, vá para "SQL Editor"
2. Clique "New Query"
3. Copie TODO conteúdo de: supabase-schema-pro.sql
4. Cole na query
5. Clique "RUN" no canto inferior direito
6. Aguarde 10 segundos para executar
```

### Passo 3: Criar Bucket (1 min)
```
1. Supabase → Storage
2. "Create new bucket"
3. Name: camera-images
4. Marque "Public bucket"
5. Create
```

### Passo 4: Criar Usuário (1 min)
```
1. Supabase → Authentication
2. Users → "Invite user"
3. Email: seu@email.com
4. Aceite o email
5. Define uma senha
```

### Passo 5: Abrir Dashboard (1 min)
```
1. Abra index.html no navegador
2. Login com: seu@email.com + senha
3. ✅ Dashboard carregado!
```

---

## 🎬 Usando o Dashboard

### Adicionar Câmera
```
Dashboard → "+ Nova câmera"

Preencha:
  Nome: "Entrada Principal" (ou qualquer nome)
  Serial: "0355000200889ae8fa61" (seu SN real)
  MAC: "00:88:9A:E8:FA:61" (seu MAC real)
  IP: "192.168.1.10" (seu IP real)
  Setor: "Entrada" (qualquer setor)
  Status: Online ✓
  
  ✓ Ativar "Detectar movimento..."
  
Clique "Salvar câmera"
```

### Filtrar Câmeras
```
Buscar por nome:
  → Digite na caixa "Buscar por nome..."

Filtrar por setor:
  → Abra dropdown "Todos os setores"
  → Selecione um setor

Filtrar por status:
  → Abra dropdown "Todos os status"
  → Selecione Online/Offline
```

### Ver Imagens
```
Na câmera adicionada:
  1. Clique botão "Fotos"
  2. Veja galeria de imagens capturadas
  3. Clique em imagem para ampliar
```

### Exportar Dados
```
No topo do dashboard:
  Clique botão "📥 CSV"
  
Um arquivo será baixado automaticamente:
  cameras-2024-08-13.csv
  
Abra em Excel ou Google Sheets
```

---

## 🔧 Primeiros Problemas?

### "Erro ao fazer login"
```
✓ Confirme que email foi criado no Supabase
✓ Confirme que aceitou o email de convite
✓ Verifique senha está correta
```

### "Câmeras não aparecem"
```
✓ Recarregue a página (F5)
✓ Abra Console (F12) e procure por erros
✓ Confirme que SQL foi executado no Supabase
```

### "Imagens não salvam"
```
✓ Confirm que bucket "camera-images" existe
✓ Marque como Público (Public bucket)
✓ Ative "Detectar movimento..."
```

---

## 📁 Arquivos Principais

| Arquivo | Para Quê |
|---------|----------|
| **index.html** | Abrir no navegador (o dashboard) |
| **supabase-schema-pro.sql** | Cole no SQL Editor do Supabase |
| **SETUP.md** | Instruções detalhadas |
| **TROUBLESHOOTING.md** | Problemas e soluções |

---

## 🎓 Próximas Ações

### Melhorar Câmeras
```
1. Preencha todos os campos (MAC, IP, Setor)
2. Organize por setor
3. Mantenha status atualizado
```

### Capturar Imagens
```
1. Marque "Detectar movimento..."
2. Sistema capturará fotos automaticamente
3. Veja na aba "Fotos"
```

### Exportar Relatórios
```
1. Clique "📥 CSV"
2. Abra no Excel
3. Crie gráficos e análises
```

---

## 📞 Links Úteis

- **Supabase**: https://supabase.com
- **Documentação**: https://supabase.com/docs
- **Comunidade**: https://discord.gg/supabase

---

## ✅ Checklist de Setup

- [ ] Projeto Supabase criado
- [ ] URL e Anon Key anotadas
- [ ] SQL executado no SQL Editor
- [ ] Bucket "camera-images" criado
- [ ] Usuário criado em Authentication
- [ ] index.html aberto no navegador
- [ ] Login realizado com sucesso
- [ ] Primeira câmera adicionada
- [ ] Movimento detectado e foto capturada
- [ ] CSV exportado com sucesso

---

## 🚀 Está Tudo Pronto!

Seu dashboard profissional agora:
- ✅ Gerencia câmeras com segurança
- ✅ Detecta movimento automaticamente
- ✅ Captura imagens em Supabase
- ✅ Filtra por setor e status
- ✅ Exporta dados em CSV
- ✅ Funciona em mobile, tablet e desktop

**Aproveite! 🎉**

---

*Última atualização: 13 de agosto de 2024*
