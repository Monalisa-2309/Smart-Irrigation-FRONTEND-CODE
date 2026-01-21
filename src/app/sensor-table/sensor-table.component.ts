import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SensorService,SensorData } from '../services/sensor.service';

@Component({
  selector: 'app-sensor-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sensor-table.component.html',
  styleUrls: ['./sensor-table.component.css']
})
export class SensorTableComponent implements OnInit {
  data: SensorData[] = [];
  page: number = 0;
  size: number = 10;
  totalItems: number = 0;

  constructor(private sensorService: SensorService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.sensorService.getAll(this.page, this.size).subscribe(res => {
      this.data = res;
      // You might need to adjust this based on your API response structure
      // this.totalItems = res.totalItems;
    });
  }

  nextPage() {
    this.page++;
    this.loadData();
  }

  previousPage() {
    if (this.page > 0) {
      this.page--;
      this.loadData();
    }
  }

  exportCSV() {
    this.sensorService.exportCSV().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sensor_data.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}