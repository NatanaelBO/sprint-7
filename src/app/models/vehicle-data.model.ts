// Shape returned by POST /vehicleData -> body { vin }
export interface VehicleData {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: 'on' | 'off';
  lat: number;
  long: number;
}

export interface VehicleDataRequest {
  vin: string;
}
