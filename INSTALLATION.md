# 📖 Installation Guide - Next.js Cameras Dashboard

Complete step-by-step guide to set up the Cameras Dashboard.

## ✅ Pre-requisites

- [ ] Node.js 18.17.0+ ([Download](https://nodejs.org))
- [ ] npm 9.0.0+ (included with Node.js)
- [ ] Git ([Download](https://git-scm.com))
- [ ] Supabase account ([Sign up](https://supabase.com))

## 📦 Step 1: Install Dependencies

```bash
cd cameras-nextjs
npm install
```

**What this does:**
- Installs Next.js, React, TypeScript, Tailwind CSS
- Installs Supabase client libraries
- Installs development tools and linters

**Expected output:**
```
added 284 packages in 2m
```

## 🔑 Step 2: Configure Environment Variables

### 2.1 Copy Example File
```bash
cp .env.local.example .env.local
```

### 2.2 Get Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project → Settings → API
3. Copy these values:
   - **Project URL** → Paste into `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon Key** → Paste into `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Service Role Key** → Paste into `SUPABASE_SERVICE_ROLE_KEY`

### 2.3 Edit `.env.local`

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Application Settings
NEXT_PUBLIC_APP_NAME=Cameras Dashboard
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Feature Flags
NEXT_PUBLIC_ENABLE_MOTION_DETECTION=true
NEXT_PUBLIC_ENABLE_LIVE_STREAM=true
NEXT_PUBLIC_ENABLE_EXPORT_CSV=true
```

## 💾 Step 3: Setup Database Schema

### 3.1 Create Tables

1. In Supabase Dashboard → **SQL Editor**
2. Click **"New Query"**
3. Copy **entire** content from `supabase-schema.sql`
4. Paste into the query editor
5. Click **RUN** (bottom right)
6. Wait for "Query successful" message

**What gets created:**
- `cameras` table - Stores camera configurations
- `camera_captures` table - Stores captured images metadata
- RLS policies - Secure user data isolation
- Indexes - Performance optimization
- Triggers - Automatic timestamp updates

### 3.2 Verify Tables

In Supabase Dashboard → **Table Editor**:
- [ ] `cameras` table exists
- [ ] `camera_captures` table exists
- [ ] Both show your schema columns

## 📦 Step 4: Create Storage Bucket

### 4.1 Create Bucket

1. Supabase Dashboard → **Storage**
2. Click **"Create new bucket"**
3. Fill in:
   - **Name:** `camera-images`
   - **Public bucket:** ✅ Check this
4. Click **Create**

### 4.2 Set Bucket Policies

1. Click on `camera-images` bucket
2. Go to **Policies** tab
3. Click **"New policy"** → **"For bucket"**
4. Select **"Allow public download/preview"**
5. Click **Review** → **Save**

## 👤 Step 5: Create User Account

### 5.1 In Supabase Auth

1. Supabase Dashboard → **Authentication**
2. Click **"Users"** tab
3. Click **"Invite user"**
4. Enter:
   - **Email:** your@email.com
   - Click **Send invite**

### 5.2 Complete Signup

1. Check your email for Supabase invite
2. Click link in email
3. Set your password
4. Confirm email

## 🚀 Step 6: Run Development Server

```bash
npm run dev
```

**Expected output:**
```
> next dev
  ▲ Next.js 14.1.3
  - Local:        http://localhost:3000
  - Environments: .env.local
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

## 🔑 Step 7: Test Login

1. Open browser → `http://localhost:3000/auth`
2. Login with credentials:
   - **Email:** your@email.com
   - **Password:** (the one you set)
3. Should redirect to dashboard at `http://localhost:3000`

## ➕ Step 8: Add First Camera

1. On dashboard, click **"Nova Câmera"** button
2. Fill in:
   - **Nome:** "Test Camera"
   - **Serial:** "ABC123"
   - **MAC:** "00:11:22:33:44:55"
   - **IP:** "192.168.1.100"
   - **Setor:** "Test"
   - Check **"Ativar detecção de movimento"**
3. Click **"Salvar Câmera"**
4. Camera should appear on dashboard

## ✨ Step 9: Test Features

### Test Filtering
- [ ] Search by camera name
- [ ] Filter by sector
- [ ] Filter by status (online/offline)
- [ ] Clear all filters

### Test CRUD
- [ ] Edit camera (click edit button)
- [ ] Delete camera (click delete button)
- [ ] Add multiple cameras
- [ ] View statistics update

## 🎉 Success!

Your Cameras Dashboard is now running!

**Next steps:**
- [ ] Read API documentation
- [ ] Customize colors in `src/styles/globals.css`
- [ ] Add more cameras
- [ ] Set up motion detection
- [ ] Deploy to production (see below)

## 🚀 Deployment

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts, connect GitHub repo.

### Option 2: Railway

1. Push code to GitHub
2. Go to [Railway.app](https://railway.app)
3. Click "New Project"
4. Select GitHub repo
5. Add environment variables from `.env.local`
6. Deploy

### Option 3: Render

1. Push code to GitHub
2. Go to [Render.com](https://render.com)
3. Create "New Web Service"
4. Connect GitHub repo
5. Add environment variables
6. Deploy

## 🆘 Troubleshooting

### "Module not found" errors
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### Port 3000 already in use
```bash
# Use different port
npm run dev -- -p 3001
```

### Environment variables not loading
```bash
# Restart dev server after changing .env.local
# Kill server with Ctrl+C and run npm run dev again
```

### Supabase connection errors
- [ ] Check NEXT_PUBLIC_SUPABASE_URL is correct
- [ ] Check NEXT_PUBLIC_SUPABASE_ANON_KEY is not empty
- [ ] Verify Supabase project is active
- [ ] Check browser DevTools → Network tab for actual error

### Database queries return 401 Unauthorized
- [ ] Verify RLS policies exist in Supabase SQL
- [ ] Check that tables have policies for auth.uid()
- [ ] Try running `supabase-schema.sql` again

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Having issues?** Check the troubleshooting section or contact support.
