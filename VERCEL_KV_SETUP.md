# Vercel KV Setup Instructions

## 🚀 Setup Steps (Do esto AHORA)

### 1. Create Vercel KV Database

1. Go to https://vercel.com/dashboard
2. Select your project: `lol-manager`
3. Click **Storage** tab (top navigation)
4. Click **Create Database**
5. Select **KV** (Redis)
6. Name it: `lol-accounts`
7. Region: Choose closest to you
8. Click **Create**

✅ Vercel will automatically inject these env vars to your project:
- `KV_URL`
- `KV_REST_API_URL`  
- `KV_REST_API_TOKEN`
- `KV_REST_API_READ_ONLY_TOKEN`

### 2. Firebase Admin Setup (for token verification)

The API needs Firebase Admin SDK to verify user tokens.

**Option A: Automatic (Recommended)**
Vercel can auto-detect your Firebase project if you deploy from the same account.

**Option B: Manual**
If automatic doesn't work, add these env vars in Vercel:

1. Go to your Firebase Console
2. Project Settings → Service Accounts
3. Click "Generate New Private Key"
4. Download the JSON file
5. In Vercel Dashboard → Settings → Environment Variables, add:
   ```
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=your-service-account@...
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```

### 3. Deploy

```bash
vercel --prod
```

## ✅ How to Verify It Works

1. Login to the app
2. Add a new account
3. Check console for "Guardada en la nube"
4. Refresh page (F5)
5. Account should still be there ✅

## 🐛 Troubleshooting

**"401 Unauthorized" errors:**
- Check that Firebase Admin env vars are set correctly
- Make sure you're logged in

**Accounts not saving:**
- Verify KV database is created and linked
- Check Vercel logs: `vercel logs`

**"Module not found" errors:**
- Run: `npm install`
- Redeploy: `vercel --prod`
