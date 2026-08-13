-- ============================================================================
-- SCHEMA SQL DO SUPABASE - PPA DASHBOARD PROFISSIONAL
-- ============================================================================
-- Execute este script no SQL Editor do Supabase para criar a estrutura completa

-- ============================================================================
-- 1. TABELA PRINCIPAL: CÂMERAS
-- ============================================================================
create table if not exists public.cameras (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  serial text not null,
  mac text,
  ip text,
  sector text,
  model text default 'PPA Bullet IP',
  url text,
  status text default 'online' check (status in ('online','offline')),
  obs text,
  motion_detection_enabled boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, serial)
);

-- ============================================================================
-- 2. TABELA DE CAPTURAS: IMAGENS COM MOVIMENTO
-- ============================================================================
create table if not exists public.camera_captures (
  id uuid primary key default gen_random_uuid(),
  camera_id uuid not null references public.cameras(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  capture_time timestamptz default now(),
  motion_detected boolean default false,
  image_path text,
  thumbnail_path text,
  file_size_bytes integer,
  metadata jsonb,
  created_at timestamptz default now()
);

-- ============================================================================
-- 3. TRIGGERS PARA UPDATED_AT
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_cameras_updated_at on public.cameras;
create trigger trg_cameras_updated_at
before update on public.cameras
for each row
execute function public.set_updated_at();

-- ============================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on cameras table
alter table public.cameras enable row level security;

-- Users can only see their own cameras
create policy "Users can view their own cameras"
  on public.cameras for select
  using (auth.uid() = user_id);

-- Users can insert their own cameras
create policy "Users can insert their own cameras"
  on public.cameras for insert
  with check (auth.uid() = user_id);

-- Users can update their own cameras
create policy "Users can update their own cameras"
  on public.cameras for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can delete their own cameras
create policy "Users can delete their own cameras"
  on public.cameras for delete
  using (auth.uid() = user_id);

-- Enable RLS on camera_captures table
alter table public.camera_captures enable row level security;

-- Users can only see captures from their own cameras
create policy "Users can view captures from their cameras"
  on public.camera_captures for select
  using (auth.uid() = user_id);

-- Users can insert captures for their own cameras
create policy "Users can insert captures for their cameras"
  on public.camera_captures for insert
  with check (auth.uid() = user_id);

-- Users can delete captures from their own cameras
create policy "Users can delete captures from their cameras"
  on public.camera_captures for delete
  using (auth.uid() = user_id);

-- ============================================================================
-- 5. ÍNDICES PARA PERFORMANCE
-- ============================================================================
create index if not exists idx_cameras_user_id on public.cameras(user_id);
create index if not exists idx_cameras_serial on public.cameras(serial);
create index if not exists idx_cameras_mac on public.cameras(mac);
create index if not exists idx_cameras_ip on public.cameras(ip);
create index if not exists idx_cameras_sector on public.cameras(sector);
create index if not exists idx_cameras_status on public.cameras(status);

create index if not exists idx_captures_camera_id on public.camera_captures(camera_id);
create index if not exists idx_captures_user_id on public.camera_captures(user_id);
create index if not exists idx_captures_time on public.camera_captures(capture_time);
create index if not exists idx_captures_motion on public.camera_captures(motion_detected);

-- ============================================================================
-- 6. STORAGE BUCKETS (Executar via Dashboard do Supabase)
-- ============================================================================
-- 1. Criar bucket: camera-images
--    - Nome: camera-images
--    - Público: Sim (para visualização de imagens no painel)
--
-- 2. Após criar o bucket, execute a política abaixo no SQL:

-- Create storage bucket (via UI é mais fácil)
-- insert into storage.buckets (id, name, public)
-- values ('camera-images', 'camera-images', true)
-- on conflict do nothing;

-- Allow users to upload to their camera folder
-- create policy "Users can upload to their camera folders"
-- on storage.objects for insert
-- with check (
--   bucket_id = 'camera-images' AND
--   (storage.foldername(name))[1] = auth.uid()::text
-- );

-- Allow users to read their camera images
-- create policy "Users can read their camera images"
-- on storage.objects for select
-- using (
--   bucket_id = 'camera-images' AND
--   (storage.foldername(name))[1] = auth.uid()::text
-- );

-- Allow users to delete their camera images
-- create policy "Users can delete their camera images"
-- on storage.objects for delete
-- using (
--   bucket_id = 'camera-images' AND
--   (storage.foldername(name))[1] = auth.uid()::text
-- );

-- ============================================================================
-- 7. VIEWS ÚTEIS
-- ============================================================================

-- View: Resumo de câmeras e capturas por usuário
create or replace view public.vw_camera_summary as
select
  c.id,
  c.user_id,
  c.name,
  c.serial,
  c.sector,
  c.status,
  count(distinct cc.id) as total_captures,
  count(distinct case when cc.motion_detected then cc.id end) as motion_captures,
  max(cc.capture_time) as last_capture_time
from public.cameras c
left join public.camera_captures cc on c.id = cc.camera_id
group by c.id, c.user_id, c.name, c.serial, c.sector, c.status;

-- ============================================================================
-- INSTRUÇÕES DE CONFIGURAÇÃO NO DASHBOARD SUPABASE
-- ============================================================================
/*

### PASSO 1: Criar projeto Supabase
- Acesse supabase.com
- Crie um novo projeto
- Copie a URL do projeto e a chave anon

### PASSO 2: Criar Storage Bucket
- Vá para "Storage" no painel
- Clique em "Create new bucket"
- Nome: camera-images
- Marque "Public bucket"
- Clique "Create"

### PASSO 3: Executar este SQL
- Vá para "SQL Editor"
- Crie uma nova query
- Cole o conteúdo deste arquivo
- Clique "Run"

### PASSO 4: Configurar no Dashboard HTML
- Abra index.html no navegador
- Na tela de login, use Supabase Auth (crie uma conta)
- Configure a URL e chave do projeto nas variáveis JavaScript
- Ou armazene em localStorage

### PASSO 5: Integração de Câmeras
- Adicione câmeras pelo formulário
- Configure detecção de movimento
- O sistema salvará imagens automaticamente no Storage

*/
