# PPA Dashboard Profissional - Documentação Completa

## 🎯 O que é?

Um painel web profissional para gerenciar câmeras PPA Bullet IP com:
- ✅ **Autenticação real** via Supabase Auth
- ✅ **Slots dinâmicos** de câmeras com responsividade
- ✅ **Filtros por setor** para organização
- ✅ **Detecção de movimento** automática
- ✅ **Armazenamento de imagens** no Supabase Storage
- ✅ **Exportação em CSV** dos registros
- ✅ **Row Level Security** para isolamento de dados

---

## 📋 Pré-requisitos

1. **Supabase Project** (gratuito)
   - Acesse: https://supabase.com
   - Crie uma conta (GitHub, Google ou email)
   - Crie um novo projeto

2. **Navegador Web Moderno**
   - Chrome, Firefox, Safari ou Edge
   - Com suporte a WebGL e Canvas

3. **Câmeras PPA Bullet IP**
   - Serial Number (SN) único
   - Endereço MAC
   - Endereço IP na rede local

---

## 🚀 Configuração (Passo a Passo)

### Passo 1: Preparar o Supabase

#### 1.1 Criar um novo projeto
```
1. Acesse supabase.com
2. Clique em "New Project"
3. Escolha o banco de dados (qualquer região serve)
4. Anote:
   - Project URL: https://xxxx.supabase.co
   - Anon Key: (copie do menu Settings > API)
```

#### 1.2 Executar o Schema SQL
```
1. No painel Supabase, vá para "SQL Editor"
2. Clique em "New Query"
3. Copie o conteúdo de `supabase-schema-pro.sql`
4. Cole na query
5. Clique em "Run"
6. Aguarde a execução
```

#### 1.3 Criar o Storage Bucket
```
1. Vá para "Storage" no menu lateral
2. Clique em "Create new bucket"
3. Nome: camera-images
4. Marque "Public bucket"
5. Clique em "Create"
```

#### 1.4 Criar um usuário de teste
```
1. Vá para "Authentication"
2. Clique em "Users"
3. Clique em "Invite"
4. Email: seu@email.com
5. Senha temporária (vai receber por email)
6. Confirme o email
```

---

### Passo 2: Abrir o Dashboard

1. Abra `index.html` no navegador
   - Ou copie para um servidor web
   - Acesse via URL

2. Na tela de login:
   ```
   Email: seu@email.com
   Senha: (a que recebeu por email)
   ```

3. Você será redirecionado ao dashboard

---

### Passo 3: Adicionar Câmeras

#### Criar uma nova câmera

```
1. Clique em "+ Nova câmera"
2. Preencha:
   - Nome: "Entrada Principal"
   - Serial (SN): "0355000200889ae8fa61"
   - MAC: "00:88:9A:E8:FA:61"
   - IP: "192.168.1.10"
   - Setor: "Entrada"
   - Modelo: "PPA Bullet IP"
   - URL do painel: "http://192.168.1.10"
   - Status: "Online" ou "Offline"
   - Observações: "Câmera de entrada, monitora acesso"

3. (Opcional) Marque "Detectar movimento..." para capturar imagens
4. Clique em "Salvar câmera"
```

#### Editar câmera
```
1. Clique no botão "Editar" na câmera
2. Modifique os dados
3. Clique em "Salvar câmera"
```

#### Remover câmera
```
1. Clique em "Editar" na câmera
2. Clique em "Remover"
3. Confirme a exclusão
```

---

## 🔍 Usando Filtros

### Buscar por nome
```
Digite na caixa "Buscar por nome..."
Filtra câmeras em tempo real
```

### Filtrar por setor
```
1. Abra o dropdown "Todos os setores"
2. Selecione um setor específico
3. Vê apenas câmeras daquele setor
```

### Filtrar por status
```
1. Abra o dropdown "Todos os status"
2. Selecione "Online" ou "Offline"
3. Filtra apenas câmeras com esse status
```

---

## 📸 Captura e Armazenamento de Imagens

### Ativar detecção de movimento

```
1. Ao adicionar ou editar câmera
2. Marque: "Detectar movimento e salvar imagens automaticamente"
3. O sistema detectará movimento no canvas
4. Imagens serão salvas automaticamente
```

### Visualizar imagens capturadas

```
1. Clique no botão "Fotos" em uma câmera
2. Veja a galeria de imagens capturadas
3. Clique em uma imagem para ampliar
```

### Estrutura de armazenamento

```
Storage: camera-images
  └── {user-id}/
      └── {camera-id}/
          ├── 2024-08-13_14-23-45_motion.jpg
          ├── 2024-08-13_14-23-50_motion.jpg
          └── ...
```

---

## 📊 Exportar Dados (CSV)

```
1. Clique no botão "📥 CSV" no topo
2. Um arquivo será baixado automaticamente
3. Nome: cameras-2024-08-13.csv
4. Abre em Excel ou Google Sheets

Colunas exportadas:
- Nome
- Serial
- MAC
- IP
- Setor
- Modelo
- Status
- URL
- Observações
```

---

## 🔐 Segurança

### Row Level Security (RLS)

Todos os dados são isolados por usuário:
```
- Cada usuário vê APENAS suas câmeras
- Imagens são acessíveis apenas pelo proprietário
- Sem acesso cruzado entre usuários
```

### Autenticação

- Login via Supabase Auth (email + senha)
- Sessão mantida no navegador
- Token JWT seguro
- Logout limpa a sessão

---

## 📱 Responsividade

O painel funciona em:

- **Desktop**: Grade de 4+ câmeras lado a lado
- **Tablet**: Grade de 2-3 câmeras
- **Mobile**: 1 câmera por linha (full width)

Todos os elementos se adaptam automaticamente.

---

## 🛠️ Desenvolvimento Avançado

### Estrutura de dados

#### Tabela: cameras
```sql
{
  id: uuid,
  user_id: uuid,
  name: text,
  serial: text,
  mac: text,
  ip: text,
  sector: text,
  model: text,
  url: text,
  status: 'online' | 'offline',
  obs: text,
  motion_detection_enabled: boolean,
  created_at: timestamptz,
  updated_at: timestamptz
}
```

#### Tabela: camera_captures
```sql
{
  id: uuid,
  camera_id: uuid,
  user_id: uuid,
  capture_time: timestamptz,
  motion_detected: boolean,
  image_path: text,
  thumbnail_path: text,
  file_size_bytes: integer,
  metadata: jsonb,
  created_at: timestamptz
}
```

### API Endpoints (via Supabase)

#### Listar câmeras do usuário
```javascript
const { data } = await supabase
  .from('cameras')
  .select('*')
  .eq('user_id', userId);
```

#### Criar câmera
```javascript
const { data } = await supabase
  .from('cameras')
  .insert([{
    user_id: userId,
    name: 'Câmera',
    serial: 'SN123',
    ...
  }]);
```

#### Upload de imagem
```javascript
await supabase.storage
  .from('camera-images')
  .upload(`${userId}/${cameraId}/image.jpg`, file);
```

---

## ❓ Troubleshooting

### "Erro de autenticação"
- Verifique email e senha
- Confirme o email no Supabase
- Tente criar um novo usuário

### "Câmeras não aparecem"
- Verifique se o Supabase URL e Key estão corretos
- Confirme RLS policies foram criadas
- Verifique console (F12) para erros

### "Imagens não salvam"
- Confirme que o bucket "camera-images" foi criado
- Verifique as storage policies
- Veja o console do navegador para erros

### "Filtros não funcionam"
- Recarregue a página
- Verifique se as câmeras têm os campos preenchidos (setor, status)
- Limpe o localStorage: `localStorage.clear()`

---

## 📞 Suporte

Para problemas:

1. Verifique o console do navegador (F12)
2. Veja os logs do Supabase (Logs > Edge Functions)
3. Teste a conexão: botão de teste de conexão no painel
4. Exporte os dados em CSV para backup

---

## 🎓 Exemplos de Uso

### Exemplo 1: Monitoramento de Entrada
```
Nome: Entrada Principal
Setor: Entrada
IP: 192.168.1.10
MAC: 00:88:9A:E8:FA:61
Motion Detection: ✓ Ativado
→ Sistema captura foto toda vez que há movimento
```

### Exemplo 2: Câmera em Estoque
```
Nome: Câmera Estoque
Setor: Estoque
IP: 192.168.1.20
Status: Online
Motion Detection: ✗ Desativado
→ Apenas registro da câmera, sem captura automática
```

### Exemplo 3: Câmera Offline para Manutenção
```
Status: Offline
Obs: "Manutenção programada para 2024-08-15"
→ Aparece na lista mas com indicador de offline
```

---

## 📈 Próximas Funcionalidades

Planejadas:
- [ ] Live stream de câmeras
- [ ] Reconhecimento facial
- [ ] Análise de eventos em timeline
- [ ] Alertas por WhatsApp/Email
- [ ] API mobile
- [ ] Integração com sistemas de controle de acesso

---

## 📄 Licença

Este projeto é fornecido como está, para uso pessoal e corporativo.

---

**Última atualização**: 13 de agosto de 2024
**Versão**: 2.0 - Profissional com Supabase Auth
