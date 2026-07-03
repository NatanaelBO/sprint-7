import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, pluck } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Vehicle, VehiclesResponse } from '../models/vehicle.model';
import { VehicleData, VehicleDataRequest } from '../models/vehicle-data.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Calls the REAL backend: GET http://localhost:3001/vehicles
  // (the PDF mentions GET /vehicle at port 3000 - that endpoint does not
  // exist in api.js, so we use /vehicles on port 3001 instead)
  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<VehiclesResponse>(`${this.apiUrl}/vehicles`).pipe(
      pluck('vehicles'),
      catchError(this.handleError)
    );
  }

  // Convenience: filter the already-fetched vehicle list by model name.
  filterByName(vehicles: Vehicle[], term: string): Vehicle[] {
    if (!term) {
      return vehicles;
    }
    const normalized = term.trim().toLowerCase();
    return vehicles.filter(v => v.vehicle.toLowerCase().includes(normalized));
  }

  // Calls the REAL backend: POST http://localhost:3001/vehicleData
  // Body must match api.js: { vin }
  // (the PDF mentions GET /vehicleData at port 3000 with query params -
  // api.js instead expects a POST with a JSON body, so we follow api.js)
  getVehicleData(vin: string): Observable<VehicleData> {
    const payload: VehicleDataRequest = { vin };
    return this.http.post<VehicleData>(`${this.apiUrl}/vehicleData`, payload).pipe(
      map(data => data),
      catchError(this.handleError)
    );
  }

  private handleError(err: HttpErrorResponse) {
    const message = err.error?.message || 'Falha na comunicação com o servidor!';
    return throwError(() => new Error(message));
  }
}
