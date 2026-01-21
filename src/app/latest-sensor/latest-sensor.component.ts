import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SensorService ,SensorData} from '../services/sensor.service';

@Component({
  selector: 'app-latest-sensor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './latest-sensor.component.html',
  styleUrls: ['./latest-sensor.component.css']
})
export class LatestSensorComponent implements OnInit {
  latest: SensorData | null = null;

  constructor(private sensorService: SensorService) {}

  ngOnInit() {
    this.sensorService.getLatest().subscribe(res => this.latest = res);
  }
}
