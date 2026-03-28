# 🧪 Test Notificaciones Push

Para probar que las notificaciones funcionan, puedes usar cURL o Postman.

## Datos necesarios
1. **Server Key**: Consíguelo en Firebase Console → Project Settings → Cloud Messaging
2. **FCM Token**: Revisa Firestore → Colección `users` → Tu usuario → campo `fcmToken`

## Comando cURL

```bash
curl -X POST -H "Authorization: key=TU_SERVER_KEY" -H "Content-Type: application/json" -d '{
  "to": "TU_FCM_TOKEN",
  "notification": {
    "title": "🚨 Alerta de Decay",
    "body": "Tu cuenta Faker #T1 decae en 24 horas. ¡Juega una ranked!",
    "icon": "/icon-192.png"
  },
  "data": {
    "url": "/"
  }
}' https://fcm.googleapis.com/fcm/send
```

Si recibes la notificación en tu celular/PC, ¡funciona! 🎉
