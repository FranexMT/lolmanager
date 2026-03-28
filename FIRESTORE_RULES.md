# 🔒 Subir Reglas de Firestore

Las reglas de Firestore ya están en el archivo `firestore.rules`. Ahora necesitas subirlas a Firebase:

## Opción 1: Desde Firebase Console (Más Fácil)

1. Ve a Firebase Console → **Firestore Database**
2. Click en la pestaña **"Reglas"** o **"Rules"**
3. Copia y pega este contenido:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // User accounts subcollection
      match /accounts/{accountId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

4. Click en **"Publicar"** o **"Publish"**

## Opción 2: Desde Firebase CLI

```bash
firebase deploy --only firestore:rules
```

---

¡Hazlo desde la consola (Opción 1) que es más rápido! 🚀
