# International Radio

Escucha emisoras de radio en vivo de todo el mundo desde el navegador. Elige un país, sintoniza una estación y descubre una frase típica de su idioma. Frontend en **Next.js** con una **API FastAPI** que consulta [radio-browser.info](https://www.radio-browser.info/).

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)

![Página de inicio](docs/screenshots/landing.png)

## Características

- **28 países** con sus emisoras en vivo, agrupadas por país.
- **Reproductor completo**: play/pausa, estación anterior/siguiente, control de volumen, carátula y estado de conexión.
- **Frases y palabras locales**: cada país incluye un set de 5 expresiones con su traducción, navegable desde la tarjeta cultural.
- **Mapa mundial interactivo** con Leaflet: más de 600 estaciones ubicadas por coordenadas.
- **Diseño responsive** con menú de países en móvil y lista lateral en escritorio.
- **Manejo de errores**: estados de carga, país sin estaciones y estaciones caídas.
- **Accesibilidad**: foco visible, etiquetas ARIA y respeto por `prefers-reduced-motion`.

## Capturas

| Inicio | Reproductor |
| --- | --- |
| ![Inicio](docs/screenshots/landing.png) | ![Reproductor](docs/screenshots/player.png) |

| Mapa mundial |
| --- |
| ![Mapa mundial](docs/screenshots/world-map.png) |

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript |
| Estilos | Tailwind CSS 4, tipografías `Fraunces` y `DM Sans` |
| Mapas | Leaflet + React Leaflet |
| API | FastAPI + Uvicorn |
| Fuente de datos | [radio-browser.info](https://www.radio-browser.info/) |

## Estructura del proyecto

```
international-radio-next/
├── public/
│   └── paises.json          # Países, idioma y frases con traducción
├── src/
│   ├── app/
│   │   ├── page.tsx         # Landing
│   │   ├── radio/           # Reproductor
│   │   └── world/           # Mapa mundial
│   ├── components/
│   │   ├── RadioPlayer.tsx  # Reproductor y lista de países
│   │   ├── Culturebox.tsx   # Tarjeta de frases locales
│   │   └── Map.tsx          # Mapa Leaflet
│   └── types/               # Tipos compartidos
└── python-api/
    ├── main.py              # API FastAPI
    └── requirements.txt
```

## Requisitos

- Node.js 20 o superior
- Python 3.10 o superior

## Puesta en marcha

### 1. API (FastAPI)

```bash
cd python-api
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Frontend (Next.js)

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> Si el puerto `8000` está ocupado o bloqueado (por ejemplo, en Windows con `WinError 10013`), levanta la API en `8001` y ajusta `NEXT_PUBLIC_API_URL` en consecuencia.
>
> El script `dev` usa webpack (`next dev --webpack`) para evitar un fallo de Turbopack en esta ruta de proyecto.

## Endpoints de la API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/ping` | Verificación de estado del servicio. |
| `GET` | `/radios?country=Colombia` | Estaciones de un país (nombre en inglés). |
| `GET` | `/all` | Hasta 1000 estaciones con coordenadas para el mapa. |
| `GET` | `/test?country=Colombia` | Respuesta cruda de radio-browser (depuración). |

Los orígenes permitidos por CORS se configuran con `ALLOWED_ORIGINS` (separados por comas).

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000`. |
| `npm run build` | Build de producción. |
| `npm run start` | Sirve el build de producción. |
| `npm run lint` | Ejecuta ESLint. |

## Datos

`public/paises.json` es la fuente única de países, idiomas y frases. Cada entrada tiene la forma:

```json
{
  "nombre": "Colombia",
  "codigo": "CO",
  "ingles": "Colombia",
  "idioma": "Spanish",
  "frases": [
    { "texto": "¿Quiubo?", "traduccion": "What's up?" }
  ]
}
```

Los streams y metadatos provienen de radio-browser.info; las estaciones pueden dejar de estar disponibles sin previo aviso.

## Limitaciones conocidas

- Algunas estaciones no reproducen por CORS, contenido mixto (HTTP dentro de HTTPS) o porque ya no están en línea.
- `/all` está limitado a las primeras 1000 estaciones con geolocalización.
- El proyecto no incluye una licencia explícita.
