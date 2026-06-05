# Flight Tracker Dashboard

A simple flight tracking app that shows where flights are on a live map. You can see all active, delayed, and arrived flights at once, click on any flight to see where it's headed, and filter by airline, status, or airport. It's built with Angular and uses Leaflet maps to make everything interactive.

The app covers 30 flights across India and a few international routes — airlines like Air India, IndiGo, SpiceJet, and Vistara flying to cities like Delhi, Mumbai, Bengaluru, and even London, Dubai, and Singapore.

---

## Features

### Interactive Flight Map
- Displays all flights as colour-coded plane icons on an OpenStreetMap base layer
  - **Green** — Active
  - **Orange** — Delayed
  - **Blue** — Arrived
- Click any flight icon to draw a **dashed route line** from the plane's current position to its destination airport
- Map auto-zooms to the selected flight on click
- Clicking a different flight clears the previous route and draws the new one

### Flight Details Panel
- Clicking a flight icon opens a **popup** showing:
  - Flight Number & Callsign
  - Origin & Destination airports
  - Current Status
  - Aircraft Type
  - Departure & Arrival times
- A **details panel** alongside the map also updates with the selected flight's full information

### Search & Filter
- Filter flights by any combination of:
  - Callsign (text search)
  - Status (Active / Delayed / Arrived)
  - Origin Airport (text search)
  - Destination Airport (text search)
- **Submit** applies the filter — matching flights remain on the map and their full origin→destination routes are drawn simultaneously
- **Clear** resets all fields and restores the map to its initial state (all 30 flights, no route lines)

### Statistics Cards
Live counts at the top of the dashboard:
- Total Flights
- Active Flights
- Delayed Flights
- Arrived Flights

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 19 (standalone components) |
| Map | Leaflet 1.9.4 + OpenStreetMap tiles |
| UI / Styling | Bootstrap 5.3 |
| Reactive Forms | Angular `ReactiveFormsModule` |
| Data | Static JSON (`public/assets/data/flights.json`) |
| Language | TypeScript |

---

## Project Structure

```
src/
└── app/
    ├── header/                        # App header component
    ├── componends/                    # Feature components
    │   ├── flights-overview/          # Main dashboard (stats + map + filter)
    │   ├── flight-map/                # Leaflet map with markers & routes
    │   ├── flight-details/            # Selected flight detail panel
    │   └── search-filter/             # Filter form (callsign, status, airports)
    ├── services/
    │   └── services.service.ts        # HTTP service — loads flights.json
    └── app.routes.ts                  # Routes: /fo (dashboard), /fm (map only)

public/
└── assets/
    └── data/
        └── flights.json               # 30 flights with coordinates
```

---

## Flight Data Schema

Each flight object in `flights.json`:

```json
{
  "id": 1,
  "flightNumber": "AI101",
  "callsign": "AIRINDIA101",
  "aircraftType": "Airbus A320",
  "origin": "HYD",
  "destination": "DEL",
  "status": "Active",
  "departureTime": "06:15",
  "arrivalTime": "08:30",
  "lat": 23.46,
  "lng": 77.70,
  "originLat": 17.2313,
  "originLng": 78.4298,
  "destLat": 28.5665,
  "destLng": 77.1031
}
```


---



## Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 19

### Install dependencies

```bash
npm install
```

### Run development server

```bash
ng serve
```

Open `http://localhost:4200` in your browser. The app loads the **Flights Overview** dashboard by default.

### Build for production

```bash
ng build
```

Output is placed in `dist/flight-project/`.

---

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Redirects to `/flight` | Default redirect |
| `/flight` | `FlightsOverviewComponent` | Full dashboard (stats, map, filter, details) |
