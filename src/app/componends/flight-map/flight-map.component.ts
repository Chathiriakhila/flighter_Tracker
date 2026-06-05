import {Component,AfterViewInit,OnChanges,OnDestroy,Input,Output,EventEmitter,SimpleChanges,
  NgZone
} from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-flight-map',
  imports: [],
  templateUrl: './flight-map.component.html',
  styleUrl: './flight-map.component.css'
})
export class FlightMapComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() flights: any[] = [];
  @Input() filterApplied = false;
  @Output() flightSelected = new EventEmitter<any>();

  private map!: L.Map;
  private markerGroup!: L.LayerGroup;
  private routeGroup!: L.LayerGroup;
  private mapReady = false;
  private activeFlightId: number | null = null;

  constructor(private ngZone: NgZone) {}
  ngAfterViewInit() {
    this.map = L.map('map').setView([20.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(this.map);

    this.routeGroup  = L.layerGroup().addTo(this.map);
    this.markerGroup = L.layerGroup().addTo(this.map);

    this.mapReady = true;
    this.renderMarkers();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!changes['flights'] || !this.mapReady) return;

    this.activeFlightId = null;
    this.routeGroup.clearLayers();
    this.renderMarkers();

    if (this.filterApplied) {
      this.drawFilteredRoutes();
    } else {
      this.map.setView([20.5937, 78.9629], 5);
    }
  }

  ngOnDestroy() {
    if (this.map) this.map.remove();
  }

  // ─── Markers ──────────────────────────────────────────────────────────────

  private renderMarkers() {
    this.markerGroup.clearLayers();

    for (const flight of this.flights) {
      const marker = L.marker([flight.lat, flight.lng], {
        icon: this.planeIcon(flight.status)
      });

      marker.bindPopup(`
        <div style="min-width:155px;line-height:1.7;font-size:13px;">
          <strong style="font-size:14px;">${flight.flightNumber}</strong><br>
          <b>Callsign:</b> ${flight.callsign}<br>
          <b>From:</b> ${flight.origin}<br>
          <b>To:</b> ${flight.destination}<br>
          <b>Status:</b> ${flight.status}<br>
          <b>Aircraft:</b> ${flight.aircraftType}
        </div>
      `);

      marker.on('click', () => {
        this.ngZone.run(() => this.onFlightClick(flight));
      });

      this.markerGroup.addLayer(marker);
    }
  }

  private onFlightClick(flight: any) {
    if (this.activeFlightId === flight.id) return;
    this.activeFlightId = flight.id;
    this.flightSelected.emit(flight);
    this.drawSingleRoute(flight);   
  }

  /** Called after filter submit — draws a line for every filtered flight. */
  private drawFilteredRoutes() {
    const boundsPoints: L.LatLng[] = [];

    for (const flight of this.flights) {
      const oLat = Number(flight.originLat);
      const oLng = Number(flight.originLng);
      const dLat = Number(flight.destLat);
      const dLng = Number(flight.destLng);

      if (isNaN(oLat) || isNaN(dLat)) continue;

      const origin = L.latLng(oLat, oLng);
      const dest   = L.latLng(dLat, dLng);

      this.routeGroup.addLayer(
        L.polyline([origin, dest], {
          color: '#1d4ed8',
          weight: 3,
          opacity: 0.85,
          dashArray: '10, 8'
        })
      );

      boundsPoints.push(origin, dest);
    }

    if (boundsPoints.length > 0) {
      this.map.fitBounds(L.latLngBounds(boundsPoints), { padding: [40, 40] });
    }
  }

  /** Called when a single flight marker is clicked — clears filter routes.
   *  Line goes from the clicked icon (current position) → destination airport. */
  private drawSingleRoute(flight: any) {
    this.routeGroup.clearLayers();

    const dLat = Number(flight.destLat);
    const dLng = Number(flight.destLng);

    if (isNaN(dLat) || isNaN(dLng)) return;

    const current = L.latLng(Number(flight.lat), Number(flight.lng));
    const dest    = L.latLng(dLat, dLng);

    const line = L.polyline([current, dest], {
      color: '#1d4ed8',
      weight: 4,
      opacity: 1,
      dashArray: '10, 8'
    });

    this.routeGroup.addLayer(line);
    this.map.setView([flight.lat, flight.lng], 7);
  }

  // ─── Icons ────────────────────────────────────────────────────────────────

  private planeIcon(status: string): L.DivIcon {
    const color =
      status === 'Active'  ? '#22c55e' :
      status === 'Delayed' ? '#f97316' : '#3b82f6';
    return L.divIcon({
      className: '',
      html: `<span style="color:${color};font-size:26px;line-height:1;
                          text-shadow:0 1px 4px rgba(0,0,0,.5);">&#9992;</span>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -18]
    });
  }
}
