# 🎥 TUTORIAL VISUAL - CÓMO FUNCIONA

## PASO 1: OBTENER CREDENCIALES GOOGLE

### En Google Cloud Console:

```
console.cloud.google.com
      ↓
[Crear Proyecto]
      ↓
Nombre: "BillarApp"
      ↓
[Crear]
      ↓
Búsqueda: "YouTube Data API v3"
      ↓
[Habilitar]
      ↓
Menú: Credenciales
      ↓
[Crear Credenciales]
      ↓
Tipo: "OAuth 2.0"
      ↓
Aplicación: "Web"
      ↓
Orígenes autorizados: http://localhost:3000
      ↓
[Crear]
      ↓
COPIAR: Web Client ID
(Ej: 123456789-abc.apps.googleusercontent.com)
```

## PASO 2: ACTUALIZAR CÓDIGO

Archivo: `hooks/useYoutubeAuth.ts`

**ANTES:**
```typescript
const WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
```

**DESPUÉS:**
```typescript
const WEB_CLIENT_ID = '123456789-abcdefghijk.apps.googleusercontent.com';
```

## PASO 3: EJECUTAR

```bash
npm start
```

## PASO 4: USAR LA APP

### Pantalla Inicial:
```
┌──────────────────────────┐
│   🎱 Billar Stream       │
├──────────────────────────┤
│                          │
│ [ 📺 Conectar YouTube ]  │
│                          │
└──────────────────────────┘
```

### Click "📺 Conectar YouTube":
```
┌──────────────────────────┐
│   Google Sign-In         │
├──────────────────────────┤
│                          │
│ Inicia sesión con:       │
│ [Gmail]                  │
│                          │
│ tuemaill@gmail.com       │
│ [Autorizar]              │
│                          │
└──────────────────────────┘
```

### Después de autorizar:
```
┌──────────────────────────┐
│   🎱 Billar Stream       │
├──────────────────────────┤
│ ✅ Conectado a YouTube   │
│ [ Desconectar ]          │
│                          │
│ Título: [Partida...]     │
│                          │
│ ┌──────┐    ┌──────┐    │
│ │Jug 1 │    │Jug 2 │    │
│ │  45  │    │  32  │    │
│ └──────┘    └──────┘    │
│                          │
│ [ 🔴 Ir en Vivo ]        │
│ [ ↻ Reiniciar ]          │
│                          │
└──────────────────────────┘
```

### Click "🔴 Ir en Vivo":
```
1. Crear broadcast...
2. Iniciar transmisión...
3. ✅ ¡EN VIVO!

┌──────────────────────────┐
│ 🎱 Billar Stream 🔴      │
├──────────────────────────┤
│ ✅ Conectado a YouTube   │
│                          │
│ ┌──────┐    ┌──────┐    │
│ │Jug 1 │    │Jug 2 │    │
│ │  45  │    │  32  │    │
│ │[-][+][+5] │[-][+][+5]│
│ └──────┘    └──────┘    │
│                          │
│ Total: 77                │
│                          │
│ [ 📺 Ver en YouTube ]    │ ← NUEVO
│ [ ⏹️ Detener ]           │ ← NUEVO
│ [ ↻ Reiniciar ]          │
│                          │
└──────────────────────────┘
```

### En YouTube (mientras transmites):
```
youtube.com
      ↓
Tu canal → Transmisiones en vivo
      ↓
Muestra:
- Título: "Partida de Billar"
- Estado: TRANSMITIENDO EN VIVO
- Viewers: En tiempo real
- Descripción: Partida en vivo

Videos visibles:
[45] [32] [Total: 77]
       ↓ 
Actualiza cada vez que presionas botones
```

### Click "📺 Ver en YouTube":
```
Se abre navegador
      ↓
youtube.com/watch?v=BROADCAST_ID
      ↓
Muestra transmisión en vivo
      ↓
Viewers pueden ver
      ↓
Pueden comentar en vivo
```

### Actualizar scores:
```
En tu teléfono:
- Presionas [-] → Score baja 1
- Presionas [+] → Score sube 1
- Presionas [+5] → Score sube 5

En YouTube (tiempo real):
- Se actualiza el marcador
- Viewers ven los cambios
- Sin lag
```

### Click "⏹️ Detener":
```
1. Finalizar transmisión...
2. Guardar video...
3. ✅ Transmisión completada

┌──────────────────────────┐
│   🎱 Billar Stream       │
├──────────────────────────┤
│ ✅ Conectado a YouTube   │
│ [ Desconectar ]          │
│                          │
│ Título: [Nueva...]       │
│                          │
│ ┌──────┐    ┌──────┐    │
│ │Jug 1 │    │Jug 2 │    │
│ │  45  │    │  32  │    │
│ └──────┘    └──────┘    │
│                          │
│ [ 🔴 Ir en Vivo ]        │
│ [ ↻ Reiniciar ]          │
│                          │
└──────────────────────────┘
```

### En YouTube ahora:
```
Tu video está guardado:
- En tu canal
- Accesible públicamente
- Viewers pueden verlo después
- Se ve el marcador completo
- Pueden compartir el link
```

## 🎯 EJEMPLO REAL

**Juan quiere transmitir su partida de billar:**

1. Abre la app
2. Presiona "📺 Conectar YouTube"
   - Ingresa su Gmail (juan@gmail.com)
   - Autoriza la app
3. Ingresa título: "Campeonato de Billar - Juan vs Carlos"
4. Presiona "🔴 Ir en Vivo"
   - Se abre su transmisión en YouTube
   - Seus amigos ven el link
5. Coparte el link por WhatsApp
6. Sus amigos abren YouTube
   - Ven a Juan jugando
   - Ven el marcador en vivo
   - Ven 45 vs 32
   - Actualizándose cada vez que alguien anota
7. Después de 30 minutos, Juan presiona "⏹️ Detener"
8. El video queda grabado en su canal
9. Sus amigos pueden verlo después

## 📊 DIAGRAMA DE FLUJO

```
START
  ↓
[App]
  ↓
[NO LOGUEADO]
  ├─ [ 📺 Conectar ]
  ↓
[Google Auth]
  ├─ Usuario ingresa Gmail
  ├─ Autoriza acceso a YouTube
  ↓
[LOGUEADO]
  ├─ [ Desconectar ]
  ├─ Ingresa título
  ├─ [ 🔴 Ir en Vivo ]
  ↓
[TRANSMITIENDO]
  ├─ [ 📺 Ver en YouTube ]
  ├─ [ ⏹️ Detener ]
  ├─ [ ↻ Reiniciar ]
  ├─ Actualiza scores
  ├─ Se refleja en YouTube
  ↓
[DETIENE]
  ├─ Video guardado
  ├─ [ 🔴 Ir en Vivo ] de nuevo
  ↓
END
```

## 💡 CARACTERÍSTICAS CLAVE

| Característica | Beneficio |
|---|---|
| Login Gmail | Seguro y familiar |
| Automático | Click = En vivo |
| Tiempo real | Scores actualizan al instante |
| Profesional | Marcador bien diseñado |
| Compartible | Link directo a YouTube |
| Guardado | Video disponible después |

## 🎬 CASOS DE USO

1. **Torneo de billar**
   - Múltiples partidas
   - Espectadores en vivo
   - Historiales guardados

2. **Streaming personal**
   - Entretenimiento
   - Comunidad
   - Grabaciones

3. **Clases/Tutoriales**
   - Enseñar técnicas
   - Mostrar estrategias
   - Marcar puntos

## 🚀 PRÓXIMOS PASOS

1. Obtener Web Client ID (2 min)
2. Actualizar código (1 min)
3. Ejecutar app (1 min)
4. ¡Transmitir! 🎉

**Total: 4 minutos hasta estar en vivo**

---

¿Preguntas? Lee:
- [QUICK_START.md](./QUICK_START.md) - Rápido
- [SETUP_GOOGLE.md](./SETUP_GOOGLE.md) - Detallado
- [INTEGRATION_DONE.md](./INTEGRATION_DONE.md) - Resumen técnico
