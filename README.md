# Ruteplanlegger med Google OR-Tools

Et modernt og brukervennlig system for optimalisering av leveringsruter ved hjelp av Google OR-Tools. Applikasjonen består av en Python-backend (FastAPI) og en React-frontend.

## 🎯 Funksjoner

- **Ruteoptimalisering**: Bruk Google OR-Tools for å finne optimale leveringsruter
- **Kjøretøystyre**: Håndter multiple kjøretøy med ulik kapasitet
- **Avstandsberegning**: Automatisk beregning av avstandsmatrise basert på GPS-koordinater
- **Moderne UI**: Intuitivt brukergrensesnitt bygget med React og Tailwind CSS
- **Sanntidsresultat**: Visualiser optimerte ruter umiddelbart

## 📋 Krav

- Python 3.8+
- Node.js 16+
- npm eller yarn

## 🚀 Hurtigstart

### Backend (Python/FastAPI)

1. **Opprett virtuelt miljø** (Windows PowerShell):
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

2. **Installer avhengigheter**:
```bash
pip install -r requirements.txt
```

3. **Start serveren**:
```bash
python app.py
```

Serveren kjører på `http://localhost:8000`

### Frontend (React)

1. **Installer avhengigheter**:
```bash
cd frontend
npm install
```

2. **Start utviklingsserver**:
```bash
npm run dev
```

Appen kjører på `http://localhost:3000` (eller oppgitt port i terminalen)

## 📁 Projektstruktur

```
.
├── backend/
│   ├── app.py                 # FastAPI-applikasjon
│   ├── requirements.txt        # Python-avhengigheter
│   └── .gitignore
└── frontend/
    ├── src/
    │   ├── components/        # React-komponenter
    │   ├── pages/            # Sidekomponenter
    │   ├── services/         # API-tjenester
    │   ├── main.tsx          # Inngangspoint
    │   └── index.css         # Stilark
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── tsconfig.json
```

## 🔌 API-endepunkter

### GET /
Grunnleggende helsekontroll.

### GET /health
Returnerer status for API-serveren.

### POST /optimize-routes
Optimerer leveringsruter basert på gitte lokasjoner og kjøretøy.

**Request:**
```json
{
  "locations": [
    {
      "id": 1,
      "name": "Depot",
      "latitude": 59.9139,
      "longitude": 10.7522,
      "demand": 0
    }
  ],
  "vehicles": [
    {
      "id": 1,
      "capacity": 100,
      "start_location": 1,
      "end_location": 1
    }
  ],
  "distance_matrix": [[0, 100], [100, 0]]
}
```

### POST /calculate-distance-matrix
Beregner avstandsmatrise fra en liste med lokasjoner.

## 💡 Eksempel på bruk

1. **Legg til lokasjoner**: Registrer depot og leveringspunkter med navn og koordinater
2. **Legg til kjøretøy**: Definer kjøretøy med kapasitet og start/slutt-lokasjoner
3. **Optimer ruter**: Klikk "Optimer ruter"-knappen
4. **Se resultater**: Resultatene viser optimerte rutene, avstand og belastning per kjøretøy

## 🛠️ Teknologistabel

### Backend
- **FastAPI**: Moderne Python web-rammeverk
- **Google OR-Tools**: Kraftig optimaliseringsbibliotek
- **Pydantic**: Datavalidering
- **Uvicorn**: ASGI-webserver

### Frontend
- **React 18**: JavaScript-bibliotek for UI
- **TypeScript**: Type-sikker JavaScript
- **Tailwind CSS**: Utility-first CSS-rammeverk
- **Vite**: Moderne byggeverkøy
- **Axios**: HTTP-klient
- **Lucide React**: Ikon-bibliotek

## 📝 Lisens

MIT

## 👨‍💻 Utvikling

For å gjøre endringer:

1. Gjør endringer i relevant `src/`-mappe
2. Frontend: `npm run build` for produksjonsbygning
3. Backend: Installer nye pakker med `pip install -r requirements.txt`

## 🐛 Feilsøking

**Backend starter ikke:**
- Sjekk at port 8000 er tilgjengelig
- Verifiser at alle pakker er installert: `pip install -r requirements.txt`

**Frontend kobler ikke til API:**
- Sjekk at backend kjører på `http://localhost:8000`
- Verifiser CORS-innstillinger i `backend/app.py`

**OR-Tools-feil:**
- Installer riktig versjon: `pip install --upgrade ortools`

## 📞 Support

For problemer eller spørsmål, opprett en issue i repositoryet.
