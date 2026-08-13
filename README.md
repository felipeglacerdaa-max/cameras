# 🎥 Cameras Dashboard - Next.js Professional Edition

Professional camera management dashboard built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## ✨ Features

- ✅ **Modern Stack** - Next.js 14 with App Router, TypeScript, Tailwind CSS
- ✅ **Secure Authentication** - Supabase Auth with RLS (Row Level Security)
- ✅ **Camera Management** - Full CRUD operations with real-time filtering
- ✅ **Motion Detection** - Canvas-based motion detection with cloud storage
- ✅ **Image Capture** - Automatic capture and storage in Supabase
- ✅ **Real-time Filtering** - Filter by sector, status, and search
- ✅ **Statistics Dashboard** - Live stats on online/offline cameras
- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **Security First** - Server-side API routes with secure database queries
- ✅ **Performance Optimized** - Image optimization, caching, and lazy loading
- ✅ **API Routes** - Clean REST API for all operations
- ✅ **TypeScript** - Full type safety throughout

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17.0 or higher
- npm 9.0.0 or higher
- Supabase account (free tier available)

### Installation

1. **Clone and Install**
   ```bash
   cd cameras-nextjs
   npm install
   ```

2. **Configure Supabase**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

3. **Setup Database**
   - Go to Supabase Dashboard → SQL Editor
   - Copy & paste content from `supabase-schema.sql`
   - Execute the query

4. **Create Storage Bucket**
   - Supabase Dashboard → Storage
   - Create bucket: `camera-images`
   - Mark as "Public bucket"

5. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000/auth

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Dashboard
│   ├── auth/                # Auth pages
│   └── api/                 # API routes
│       ├── cameras/         # Camera endpoints
│       ├── cameras/[id]/    # Individual camera
│       └── auth/            # Auth endpoints
├── components/              # React components
│   ├── camera-grid.tsx      # Grid display
│   ├── camera-card.tsx      # Individual card
│   ├── camera-form.tsx      # Add/Edit form
│   ├── filter-bar.tsx       # Filtering UI
│   ├── stats.tsx            # Statistics
│   └── header.tsx           # Top navigation
├── lib/
│   └── supabase.ts          # Supabase client
├── types/
│   └── index.ts             # TypeScript types
├── styles/
│   └── globals.css          # Global styles
└── providers/
    └── auth-provider.tsx    # Auth context
```

## 🔐 Security Features

- **Row Level Security (RLS)** - Users see only their own cameras
- **Server-side API Routes** - Sensitive operations on the server
- **Environment Variables** - Secrets never exposed to client
- **JWT Authentication** - Secure token-based auth
- **HTTPS** - In production deployment
- **CORS Protected** - Only allow authorized domains

## 📊 API Endpoints

### Cameras
- `GET /api/cameras` - List all cameras
- `POST /api/cameras` - Create camera
- `PUT /api/cameras/[id]` - Update camera
- `DELETE /api/cameras/[id]` - Delete camera

### Captures
- `GET /api/cameras/[cameraId]/captures` - List captures
- `POST /api/cameras/[cameraId]/captures` - Create capture

### Auth
- `POST /api/auth/signin` - Login

## 🎨 Customization

### Change Theme Colors

Edit `src/styles/globals.css`:
```css
:root {
  --color-primary: 59 130 246; /* Blue */
  --color-accent: 139 92 246;  /* Violet */
  --color-danger: 239 68 68;   /* Red */
  /* ... */
}
```

### Modify Camera Fields

Edit `src/types/index.ts` to add/remove fields in the `Camera` interface.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set environment variables in Vercel Dashboard.

### Deploy to Other Services

- Railway: `vercel deploy --platform railway`
- Render: Push to GitHub, connect in Render Dashboard
- Self-hosted: Build with `npm run build` and start with `npm start`

## 🐛 Troubleshooting

### "Unauthorized" error
- Check Supabase credentials in `.env.local`
- Verify RLS policies are enabled in Supabase
- Check authentication headers in browser DevTools

### Cameras not loading
- Confirm SQL schema was executed
- Check network tab in DevTools
- Verify user has correct RLS permissions

### Images not saving
- Confirm bucket `camera-images` exists
- Verify bucket is marked as "Public"
- Check storage policies in Supabase

## 📚 Documentation

- [INSTALLATION.md](./INSTALLATION.md) - Detailed setup guide
- [DATABASE.md](./DATABASE.md) - Database schema reference
- [API.md](./API.md) - API documentation

## 🤝 Contributing

Contributions welcome! Please follow:
- ESLint configuration
- TypeScript strict mode
- Component naming conventions

## 📝 License

MIT License - feel free to use in your projects

## 📞 Support

- Documentation: See docs folder
- Issues: Check GitHub Issues
- Email: support@example.com

---

**Built with ❤️ using Next.js and Supabase**
