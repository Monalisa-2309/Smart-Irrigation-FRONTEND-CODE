import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common'; // Import DecimalPipe
import { FormsModule } from '@angular/forms';
import { SensorFormComponent } from '../sensor-form/sensor-form.component';
import { LatestSensorComponent } from '../latest-sensor/latest-sensor.component';
import { SensorTableComponent } from '../sensor-table/sensor-table.component';

import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { SensorService ,SensorData} from '../services/sensor.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Add DecimalPipe to imports for using the number pipe in the template
  imports: [CommonModule, FormsModule, SensorFormComponent, LatestSensorComponent, SensorTableComponent, NgChartsModule, DatePipe, DecimalPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  latest: SensorData | null = null;
  temperatureData: number[] = [];
  humidityData: number[] = [];
  soilMoistureData: number[] = [];
  timestamps: string[] = [];

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      { 
        data: [], 
        label: 'Temperature (°C)', 
        borderColor: '#e74c3c', // Coordinated with CSS red
        backgroundColor: 'rgba(231, 76, 60, 0.2)',
        tension: 0.3, // Softens the line
        fill: true,
        pointBackgroundColor: '#e74c3c'
      },
      { 
        data: [], 
        label: 'Humidity (%)', 
        borderColor: '#3498db', // Coordinated with CSS blue
        backgroundColor: 'rgba(52, 152, 219, 0.2)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#3498db'
      },
      { 
        data: [], 
        label: 'Soil Moisture (%)', 
        borderColor: '#2ecc71', // Coordinated with CSS green
        backgroundColor: 'rgba(46, 204, 113, 0.2)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#2ecc71'
      }
    ]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false, // Allows chart-container to control height
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    },
    plugins: {
      legend: { 
        position: 'top',
        labels: {
          boxWidth: 10,
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        bodyFont: {
          size: 14
        }
      }
    }
  };

  constructor(private sensorService: SensorService) {}

  ngOnInit() {
    this.loadLatest();
    this.loadChartData();
  }

  loadLatest() {
    // Note: The DatePipe in the template needs a Date object or timestamp string,
    // ensure `res.timestamp` is one of those if the service returns a specific format.
    this.sensorService.getLatest().subscribe(res => this.latest = res);
  }

  loadChartData() {
    this.sensorService.getAllForChart().subscribe(res => {
      this.temperatureData = res.map(d => d.temperature);
      this.humidityData = res.map(d => d.humidity);
      this.soilMoistureData = res.map(d => d.soilMoisture);
      
      // Use the timestamp to format the X-axis labels to only show the time
      this.timestamps = res.map(d => new Date(d.timestamp!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

      this.lineChartData.labels = this.timestamps;
      this.lineChartData.datasets[0].data = this.temperatureData;
      this.lineChartData.datasets[1].data = this.humidityData;
      this.lineChartData.datasets[2].data = this.soilMoistureData;

      // Force chart update after data is loaded and assigned
      this.lineChartData = { ...this.lineChartData };
    });
  }
}