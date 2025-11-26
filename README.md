# Idilio - Catálogo de Contenido

Aplicación React Native que muestra un catálogo de shows con categorías en carruseles horizontales y una pantalla de detalle con lista de capítulos.

## Cómo correr el proyecto

### Prerrequisitos
- Node.js >= 18
- npm o yarn

### Instalación

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar Firebase**:
   - Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilita Firestore Database (modo test)
   - Obtén las credenciales desde Project Settings → Your apps → Web app

3. **Configurar variables de entorno**:
   - Crea un archivo `.env` en la raíz del proyecto
   - Agrega tus credenciales de Firebase:
     ```
     EXPO_PUBLIC_FIREBASE_API_KEY=tu_api_key
     EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_auth_domain
     EXPO_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
     EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
     EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
     EXPO_PUBLIC_FIREBASE_APP_ID=tu_app_id
     ```

4. **Configurar la base de datos**:
   - Crea las colecciones en Firestore: `categories`, `shows`, `chapters`
   - Crea los índices compuestos necesarios:
     - `shows`: `category_id` (Ascending) + `title` (Ascending)
     - `chapters`: `show_id` (Ascending) + `chapter_number` (Ascending)

5. **Iniciar el proyecto**:
   ```bash
   npx expo start
   ```
   
   Luego presiona:
   - `i` para iOS simulator
   - `a` para Android emulator
   - `w` para web
   - Escanea el QR con Expo Go en tu dispositivo móvil

## Funciones de base de datos implementadas

El proyecto utiliza Firebase Firestore con las siguientes queries:

- `getCategories()`: Obtiene todas las categorías ordenadas por nombre usando `orderBy('name', 'asc')`
- `getShowsByCategory(categoryId)`: Obtiene shows de una categoría usando `where('category_id', '==', categoryId)` y `orderBy('title', 'asc')`
- `getShowById(showId)`: Obtiene un show por su ID usando `doc()` y `getDoc()`
- `getChaptersByShowId(showId)`: Obtiene capítulos de un show usando `where('show_id', '==', showId)` y `orderBy('chapter_number', 'asc')`
- `getShowWithChapters(showId)`: Obtiene un show completo con sus capítulos (combinación de queries)

## Decisiones técnicas

La aplicación sigue una arquitectura modular con separación clara de responsabilidades: screens, components, hooks, services y types. Se utilizan custom hooks (`useCategories`, `useShows`, `useShowDetail`) para encapsular la lógica de fetching y estado, manteniendo los componentes limpios. Para la navegación se usa `@react-navigation/native` con Stack Navigator y tipos TypeScript para type-safety. Los carruseles horizontales usan `FlatList` con `snapToInterval` para un scroll suave, y se aplican optimizaciones de performance con `React.memo` y `useCallback` donde corresponde. Firebase Firestore se eligió como base de datos por su facilidad de setup y porque permite demostrar las mismas habilidades de modelado y queries que Supabase.

## Prompts usados en IA

1. **"como confuigor un proyecto react native con expo y ts desde cero? necesito la estructura base con dependencias para navegacion y bbdd"**

2. **"cual es la mejor forma de estructurar tipos typescript para una app con categories, shows y chapters? dime tipos seguros de nav"**

3. **"como implemento custom hooks en react para fetchear datos con manejo de loading y error states? necesito hooks reutilizables para mis cats, shows, chaps"**

4. **"como creo un carrusel horizontal con fltlist en react native que tenga un scroll suave o por lo menos elegante? nefcesito usar snaptointerval para que se detenga en cada item"**

5. **"cual es la mejor practica p manejar errores de carga en imagenes en react nat? pienso mostrar un placeholder cuando alguna falle, pero sugiere por favor"**

6. **"como estructuro uan pantalla con multiples categories donde cada cat tenga su propio carrusel? quiero que cada cat cargue sus shows independientemente"**

7. **"como configuro firestore en react native con expo? dame ejemplos de queries eficientes con where y orderby, y dime como le hago para crear indices compuestos funcionales? tuve que agregar unos medio improvs para que me permitiera mostrar subcategorias (shows, chapters)"**

## Qué haría a continuación

### Mejoras de funcionalidad:
- Búsqueda de shows por título
- Sistema de favoritos con almacenamiento local
- Filtros por categoría
- Pull to refresh en HomeScreen pensando en funcionalidad portatil

### Mejoras técnicas:
- Implementar React Query para mejor manejo de cache
- Agregar tests unitarios con Jest y React Native Testing Library
- Error boundaries para capturar errores de renderizado

### Mejoras de UI/UX:
- Skeleton loaders en lugar de spinners
- Animaciones suaves con React Native Reanimated
- Dark/Light mode
- Mejor responsive design para otros dispositivos

### Mejoras de backend:
- Subir posters a Firebase Storage, tengo image urls harcodeadas en la BBDD
- Agregar autenticación para features premium
- Rate limiting para proteger el backend, obligatorio para cualquier sistema en prod
