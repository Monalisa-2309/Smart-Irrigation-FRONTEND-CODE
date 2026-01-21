import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService ,SensorData} from '../services/sensor.service';
@Component({
  selector: 'app-sensor-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sensor-form.component.html',
  styleUrls: ['./sensor-form.component.css']
})
export class SensorFormComponent {
  sensor: SensorData = { temperature: 0, humidity: 0, soilMoisture: 0, relayState: false };
  message: string = '';
getMessageClass(): string {
  if (!this.message) return 'message';
  if (this.message.includes('error') || this.message.includes('Error')) {
    return 'message error';
  } else if (this.message.includes('success') || this.message.includes('Success')) {
    return 'message success';
  } else {
    return 'message info';
  }
}
  constructor(private sensorService: SensorService) {}

  submit() {
    this.sensorService.postSensorData(this.sensor).subscribe({
      next: res => this.message = res,
      error: err => this.message = err.error
    });
  }
}
