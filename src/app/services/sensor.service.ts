import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SensorData {
  id?: number;
  temperature: number;
  humidity: number;
  soilMoisture: number;
  relayState: boolean;
  timestamp?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SensorService {
  private baseUrl = 'http://localhost:8899/api/sensor-data';

  constructor(private http: HttpClient) {}

  postSensorData(data: SensorData): Observable<any> {
    return this.http.post(`${this.baseUrl}/post`, data);
  }

  getLatest(): Observable<SensorData> {
    return this.http.get<SensorData>(`${this.baseUrl}/latest`);
  }

  getAll(page: number = 0, size: number = 10): Observable<SensorData[]> {
    return this.http.get<SensorData[]>(`${this.baseUrl}/alldata?page=${page}&size=${size}`);
  }
getAllForChart(): Observable<SensorData[]> {
  return this.http.get<SensorData[]>(`${this.baseUrl}/alldata?page=0&size=1000`);
}

  exportCSV(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/export`, { responseType: 'blob' });
  }
}
