import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestSensorComponent } from './latest-sensor.component';

describe('LatestSensorComponent', () => {
  let component: LatestSensorComponent;
  let fixture: ComponentFixture<LatestSensorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestSensorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestSensorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
