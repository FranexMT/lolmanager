# 🔥 Firebase Setup Guide

Para que el login y las notificaciones funcionen, necesitas configurar Firebase:

## Paso 1: Crear Proyecto en Firebase

1. Ve a: https://console.firebase.google.com/
2. Click en "Agregar proyecto" o "Add project"
3. Nombre del proyecto: `lol-manager` (o el que prefieras)
4. Desactiva Google Analytics (opcional)
5. Click en "Crear proyecto"

## Paso 2: Configurar Aplicación Web

1. En el dashboard del proyecto, click en el ícono **</>** (Web)
2. Nombre de la app: `LoL Account Manager`
3. **NO** marques "Firebase Hosting"
4. Click en "Registrar app"
5. Copia el `firebaseConfig` que aparece

## Paso 3: Pegar Configuración

Edita el archivo `src/services/firebase.js` y reemplaza:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "tu-project-id.firebaseapp.com",
  projectId: "tu-project-id",
  storageBucket: "tu-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

## Paso 4: Habilitar Autenticación

1. En el menú izquierdo, ve a **Authentication**
2. Click en "Get started"
3. En la pestaña "Sign-in method":
   - **Email/Password**: Click → Habilitar → Guardar
   - **Google**: Click → Habilitar → Guardar
   
## Paso 5: Configurar Firestore Database

1. En el menú izquierdo, ve a **Firestore Database**
2. Click en "Crear base de datos"
3. Modo: **Producción** (vamos a configurar reglas después)
4. Ubicación: Escoge la más cercana (ej: `us-central1`)
5. Click en "Habilitar"

### Reglas de Seguridad de Firestore

Ve a la pestaña "Reglas" y pega:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /accounts/{accountId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

Click en "Publicar"

## Paso 6: Configurar Cloud Messaging (Push Notifications)

1. En el menú izquierdo, ve a **Project Settings** (⚙️)
2. Ve a la pestaña **Cloud Messaging**
3. Copia el **Server Key** (lo usaremos después)
4. En "Web configuration", genera un nuevo par de claves VAPID
5. Copia el **Clave pública VAPID** (empieza con `B...`)

### Actualizar firebase.js con VAPID Key

En `src/services/firebase.js`, reemplaza:

```javascript
vapidKey: 'TU_VAPID_KEY_AQUI'
```

## Paso 7: Actualizar manifest.json

Edita `public/manifest.json` y agrega:

```json
{
  "gcm_sender_id": "TU_MESSAGING_SENDER_ID"
}
```

## Paso 8: Test

Ejecuta la app:
```bash
npm run dev
```

Deberías ver la pantalla de login. Intenta:
1. Crear una cuenta con email
2. Iniciar sesión con Google
3. Las cuentas se guardan en Firestore automáticamente

---

## ✅ Verificación

Para verificar que todo funciona:

1. **Auth**: Ve a Firebase Console → Authentication → Deberías ver tu usuario
2. **Firestore**: Ve a Firestore Database → Deberías ver `users/{tu-uid}/accounts`
3. **Notificaciones**: La app pedirá permiso para notificaciones

---

## 🚨 Troubleshooting

**Error: "Firebase: Error (auth/configuration-not-found)"**
→ Verifica que pegaste bien el `firebaseConfig`

**Error: "Firebase: Error (auth/unauthorized-domain)"**
→ Ve a Authentication → Settings → Authorized domains → Agrega `localhost` y tu dominio de Vercel

**Las notificaciones no funcionan**
→ Verifica que el VAPID key esté bien pegado y que hayas habilitado Cloud Messaging

---

¿Necesitas ayuda con algún paso? Avísame y te guío.
