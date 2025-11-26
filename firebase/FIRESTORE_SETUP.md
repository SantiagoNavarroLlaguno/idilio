# Firebase Firestore Setup Guide

## 1. Crear proyecto en Firebase

1. Ve a https://console.firebase.google.com/
2. Click en "Add project" o "Crear proyecto"
3. Ingresa un nombre para tu proyecto (ej: "idilio-catalog")
4. Desactiva Google Analytics si no lo necesitas (opcional)
5. Click en "Create project"

## 2. Configurar Firestore Database

1. En el menú lateral, ve a "Firestore Database"
2. Click en "Create database"
3. Selecciona "Start in test mode" (para desarrollo, permite lectura/escritura)
4. Selecciona una ubicación (elige la más cercana)
5. Click "Enable"

## 3. Crear las colecciones y documentos

### Opción A: Manualmente desde Firebase Console

1. **Crear colección "categories"**:
   - Click en "Start collection"
   - Collection ID: `categories`
   - Document ID: `cat-drama` (o deja que Firebase lo genere)
   - Campos:
     - `name` (string): "Drama"
     - `created_at` (string): fecha actual en ISO
   - Repite para:
     - `cat-comedia` → name: "Comedia"
     - `cat-populares` → name: "Populares"

2. **Crear colección "shows"**:
   - Collection ID: `shows`
   - Agrega documentos con los datos del archivo `seed-data.js`
   - Cada show necesita:
     - `title` (string)
     - `synopsis` (string)
     - `poster_url` (string)
     - `category_id` (string) - debe coincidir con un ID de categoría
     - `created_at` (string)

3. **Crear colección "chapters"**:
   - Collection ID: `chapters`
   - Agrega documentos con:
     - `show_id` (string) - debe coincidir con un ID de show
     - `chapter_number` (number)
     - `title` (string)
     - `created_at` (string)

### Opción B: Usar el script de seed (requiere Firebase Admin SDK)

Ver `seed-data.js` para la estructura completa de datos.

## 4. Crear índices compuestos

Firestore requiere índices para queries con `where` + `orderBy` en campos diferentes.

1. Ve a Firestore Database → Indexes
2. Click "Create Index"
3. Crea estos índices:

**Índice 1: shows por category_id y title**
- Collection: `shows`
- Fields:
  - `category_id` (Ascending)
  - `title` (Ascending)
- Query scope: Collection

**Índice 2: chapters por show_id y chapter_number**
- Collection: `chapters`
- Fields:
  - `show_id` (Ascending)
  - `chapter_number` (Ascending)
- Query scope: Collection

## 5. Configurar reglas de seguridad (opcional para desarrollo)

En Firestore Database → Rules, puedes usar:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all documents
    match /{document=**} {
      allow read: if true;
      allow write: if false; // Solo lectura para la app
    }
  }
}
```

## 6. Obtener credenciales de Firebase

1. Ve a Project Settings (ícono de engranaje)
2. Scroll hasta "Your apps"
3. Click en el ícono de web `</>`
4. Registra un nombre para la app (ej: "Idilio Web")
5. Copia la configuración que aparece:

```javascript
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

## 7. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```
EXPO_PUBLIC_FIREBASE_API_KEY=tu_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

## 8. Datos de ejemplo rápidos

Para probar rápidamente, puedes crear manualmente:

**1 categoría:**
- ID: `cat-drama`
- name: "Drama"

**1 show:**
- ID: `show-breaking-bad`
- title: "Breaking Bad"
- synopsis: "Un profesor de química..."
- poster_url: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"
- category_id: "cat-drama"

**3 capítulos:**
- show_id: "show-breaking-bad", chapter_number: 1, title: "Pilot"
- show_id: "show-breaking-bad", chapter_number: 2, title: "Cat's in the Bag..."
- show_id: "show-breaking-bad", chapter_number: 3, title: "...And the Bag's in the River"

¡Listo! Ya puedes probar la app.

