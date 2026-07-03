import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs/operators';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';
import { VehicleData } from '../../models/vehicle-data.model';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  // Passo 8 - vehicle model search
  modelSearchControl = new FormControl('');
  allVehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  selectedVehicle: Vehicle | null = null;

  // Passo 11 - VIN search / vehicle data table
  vinSearchControl = new FormControl('2FRHDUYS2Y63NHD22454');
  vehicleData: VehicleData | null = null;
  vinError = '';
  loadingVin = false;

  loadingVehicles = false;
  vehiclesError = '';

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    this.loadVehicles();
    this.setupModelSearch();
    this.setupVinSearch();
  }

  private loadVehicles(): void {
    this.loadingVehicles = true;
    this.vehicleService.getVehicles().subscribe({
      next: (vehicles) => {
        this.loadingVehicles = false;
        this.allVehicles = vehicles;
        this.filteredVehicles = vehicles;
        // Passo 9/10 default to the first vehicle so the cards & image aren't empty
        this.selectedVehicle = vehicles[0] ?? null;
      },
      error: (err) => {
        this.loadingVehicles = false;
        this.vehiclesError = err.message;
      }
    });
  }

  // Passo 8: buscar as opções de preenchimento no back-end (GET /vehicles)
  // and filter reactively as the user types, using RxJS operators.
  private setupModelSearch(): void {
    this.modelSearchControl.valueChanges
      .pipe(
        filter((term): term is string => term !== null),
        map(term => term.trim()),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(term => {
        this.filteredVehicles = this.vehicleService.filterByName(this.allVehicles, term);
      });
  }

  // Passo 9/10: selecting a model from the search results updates the
  // sales/connected/software cards and the centered vehicle image.
  selectVehicle(vehicle: Vehicle): void {
    this.selectedVehicle = vehicle;
    this.modelSearchControl.setValue(vehicle.vehicle, { emitEvent: false });
    this.filteredVehicles = this.allVehicles;
  }

  // Passo 11: campo de busca por código do veículo (VIN), consultando
  // POST /vehicleData no back-end real (api.js).
  private setupVinSearch(): void {
    this.vinSearchControl.valueChanges
      .pipe(
        filter((vin): vin is string => !!vin && vin.trim().length > 0),
        map(vin => vin.trim()),
        debounceTime(400),
        distinctUntilChanged()
      )
      .subscribe(vin => this.searchVin(vin));

    // initial lookup with the example VIN from the challenge
    const initialVin = this.vinSearchControl.value;
    if (initialVin) {
      this.searchVin(initialVin);
    }
  }

  private searchVin(vin: string): void {
    this.loadingVin = true;
    this.vinError = '';
    this.vehicleService.getVehicleData(vin).subscribe({
      next: (data) => {
        this.loadingVin = false;
        this.vehicleData = data;
      },
      error: (err) => {
        this.loadingVin = false;
        this.vehicleData = null;
        this.vinError = err.message;
      }
    });
  }
}
