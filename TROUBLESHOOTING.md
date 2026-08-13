# 🔧 Troubleshooting & Dicas Avançadas

## 🚨 Problemas Comuns

### ❌ "Erro: Falha ao acessar Supabase"

**Causa**: URL ou chave inválida

**Solução**:
```javascript
// Verifique no console (F12):
console.log('SUPABASE_URL:', SUPABASE_URL);
console.log('SUPABASE_KEY:', SUPABASE_KEY);

// Corrija em localStorage:
localStorage.setItem('supabase_url', 'https://seu-projeto.supabase.co');
localStorage.setItem('supabase_key', 'sua-chave-anon-real');
```

---

### ❌ "Erro: Usuário não autenticado"

**Causa**: Session expirou ou usuário não existe

**Solução**:
1. Confirme email no Supabase
2. Verifique se usuário foi criado
3. Tente fazer logout e login novamente
4. Limpe localStorage: `localStorage.clear()`

---

### ❌ "Nenhuma câmera aparece"

**Causa**: RLS policies bloqueando acesso

**Solução**:
1. Verifique se o schema SQL foi executado
2. Confirme que `user_id` está correto:
   ```javascript
   console.log('User ID:', currentUser?.id);
   ```
3. Re-execute as RLS policies no SQL Editor

---

### ❌ "Imagens não salvam"

**Causa**: Bucket não existe ou policies estão incorretas

**Solução**:
1. Verifique se bucket `camera-images` existe
2. Marque como "Público"
3. Execute storage policies do SQL:
   ```sql
   -- Verifique no SQL Editor do Supabase
   select * from storage.buckets where name = 'camera-images';
   ```

---

### ❌ "Filtros não funcionam"

**Causa**: Dados incompletos ou cache

**Solução**:
```javascript
// No console:
localStorage.clear();
location.reload();

// Garanta que todos os campos estão preenchidos:
// - name
// - sector
// - status
```

---

### ❌ "Detecção de movimento não ativa"

**Causa**: Permissões de câmera bloqueadas

**Solução**:
1. Verifique se o navegador pediu permissão
2. Clique "Permitir" para câmera
3. Recarregue a página
4. Console pode ter mensagens úteis (F12)

---

## 💡 Dicas de Performance

### 1. Otimizar Carregamento
```javascript
// Carregar apenas câmeras visíveis
const { data } = await supabase
  .from('cameras')
  .select('*')
  .range(0, 20);  // Paginar
```

### 2. Usar Índices
```sql
-- Já criados, mas confirme:
select * from pg_indexes 
where tablename = 'cameras';
```

### 3. Limpar Cache de Imagens
```javascript
// Remover imagens antigas
const { data } = await supabase.storage
  .from('camera-images')
  .list(`${userId}/`);
  
// Deletar se > 30 dias
```

---

## 🔐 Segurança Avançada

### Verificar RLS Policies
```sql
-- No SQL Editor, verifique:
select * from pg_policies 
where tablename = 'cameras';

-- Deve retornar 4 policies:
-- - Users can view their own cameras
-- - Users can insert their own cameras
-- - Users can update their own cameras
-- - Users can delete their own cameras
```

### Validar Autenticação
```javascript
// Verifique token JWT
const { data } = await supabase.auth.getSession();
console.log('Session:', data.session);
console.log('Token:', data.session?.access_token);
```

### Monitorar Logs
No painel Supabase:
1. Vá para "Logs"
2. Selecione "Edge Functions" ou "Postgres"
3. Monitore erros de SQL e API

---

## 📊 Aumentar Limites

### Aumentar Limite de Upload
```javascript
// Supabase padrão: 5MB
// Para aumentar, edite bucket settings:

// No SQL:
select * from storage.buckets 
where name = 'camera-images';
```

### Aumentar Retenção de Imagens
```javascript
// Implementar limpeza automática:
async function cleanOldImages(daysOld = 30) {
  const { data } = await supabase
    .from('camera_captures')
    .select('image_path')
    .lt('created_at', new Date(Date.now() - daysOld * 86400000));
    
  for (const item of data) {
    await supabase.storage
      .from('camera-images')
      .remove([item.image_path]);
  }
}
```

---

## 🎨 Personalizar Interface

### Mudar Cores
```css
:root {
  --primary: #38bdf8;        /* Cor principal */
  --primary-strong: #0ea5e9; /* Cor forte */
  --accent: #22c55e;         /* Cor de destaque */
  --danger: #ef4444;         /* Cor de perigo */
}
```

### Adicionar Logo
```html
<!-- Substitua a div brand-badge por: -->
<div class="brand-badge">
  <img src="logo.png" width="50" height="50">
</div>
```

### Mudar Tema (Dark/Light)
```javascript
// Adicione botão de tema:
const isDark = localStorage.getItem('theme') === 'dark';
document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';

// Toggle:
document.addEventListener('click', (e) => {
  if (e.target.id === 'themeToggle') {
    const newTheme = isDark ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    location.reload();
  }
});
```

---

## 🔄 Integração com APIs Externas

### Enviar Alertas por Email
```javascript
// Usando Supabase Functions:
async function sendAlert(camera, motionData) {
  const response = await supabase.functions.invoke('send-email', {
    body: {
      to: currentUser.email,
      subject: `Movimento detectado em ${camera.name}`,
      html: `<p>Movimento detectado em ${camera.name} às ${new Date().toLocaleTimeString()}</p>`
    }
  });
}
```

### Enviar para WhatsApp
```javascript
// Usando Twilio API:
async function sendWhatsApp(camera, phone) {
  const response = await fetch('https://api.twilio.com/...', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + twilioToken },
    body: JSON.stringify({
      to: phone,
      message: `Movimento em ${camera.name}`
    })
  });
}
```

### Integrar com Home Assistant
```javascript
// Enviar webhook:
async function triggerHomeAssistant(camera) {
  await fetch('http://192.168.1.100:8123/api/webhooks/motion_detected', {
    method: 'POST',
    body: JSON.stringify({
      camera_name: camera.name,
      camera_ip: camera.ip,
      timestamp: new Date()
    })
  });
}
```

---

## 📈 Estatísticas e Relatórios

### Dashboard de Estatísticas
```javascript
// Adicione view no Supabase:
create view camera_stats as
select 
  c.sector,
  count(c.id) as total_cameras,
  count(case when c.status = 'online' then 1 end) as online_count,
  sum(cc.count) as total_captures
from cameras c
left join (
  select camera_id, count(*) as count
  from camera_captures
  group by camera_id
) cc on c.id = cc.camera_id
group by c.sector;
```

### Gerar Relatório CSV Avançado
```javascript
async function generateDetailedReport() {
  const { data } = await supabase
    .from('cameras')
    .select(`
      *,
      camera_captures(count)
    `);
    
  // Formata como CSV com agregações
  // ... processa dados
}
```

---

## 🧪 Testar Localmente

### Usar Emulador Supabase
```bash
npm install -g supabase
supabase start
supabase link --project-ref SEU-ID
supabase db pull
```

### Testar Motion Detection
```javascript
// No console, simule movimento:
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// Desenhe algo para simular mudança:
ctx.fillStyle = 'red';
ctx.fillRect(0, 0, canvas.width, canvas.height);
```

---

## 📱 Versão Mobile

### Otimizar para Mobile
```javascript
// Detectar dispositivo:
const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

if (isMobile) {
  // Usar câmera do celular
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'environment' }
  });
}
```

### Notificações Push
```javascript
// Registrar Service Worker:
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

// Enviar notificação:
new Notification('Movimento detectado', {
  body: 'Câmera: ' + camera.name,
  icon: 'icon.png'
});
```

---

## 🆘 Contato & Suporte

### Documentação
- Supabase: https://supabase.com/docs
- MDN (Canvas): https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

### Comunidade
- Stack Overflow (tag: supabase)
- GitHub Issues
- Discord Supabase

### Diagnóstico
1. Abra Console (F12)
2. Verifique aba "Network"
3. Veja requisições para Supabase
4. Procure por erros vermelhos

---

## 📝 Checklist de Produção

- [ ] URL e chave Supabase corretas
- [ ] HTTPS ativado
- [ ] RLS policies verificadas
- [ ] Bucket storage criado e público
- [ ] Índices banco de dados criados
- [ ] Backups configurados
- [ ] Monitoramento ativo
- [ ] Rate limiting configurado
- [ ] CORS configurado corretamente
- [ ] Logs monitorados

---

**Última atualização**: 13 de agosto de 2024  
**Versão**: 2.0