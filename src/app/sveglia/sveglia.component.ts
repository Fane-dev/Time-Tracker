import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-sveglia',
  imports: [FormsModule, NgIf, ButtonComponent],
  templateUrl: './sveglia.component.html',
  styleUrl: './sveglia.component.css'
})
export class SvegliaComponent {
  alarmTime: string = '';
  isAlarmSet: boolean = false;
  alarmTriggered: boolean = false;
  private intervalId: any;

  ngOnInit() {
    this.startClock();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startClock() {
    this.intervalId = setInterval(() => {
      if (this.isAlarmSet && this.alarmTime) {
        const now = new Date();
        const currentTime = now.toTimeString().slice(0, 5);

        if (currentTime === this.alarmTime && !this.alarmTriggered) {
          this.alarmTriggered = true;
          clearInterval(this.intervalId);
          alert("⏰ Sveglia attiva!");
          this.clearAlarm();
        }
      }
    }, 1000);
  }

  setAlarm = () => {
    console.log("Set alarm called", this.alarmTime);
    if (this.alarmTime) {
      this.isAlarmSet = true;
      this.alarmTriggered = false;
    }
  }
  clearAlarm() {
    this.isAlarmSet = false;
    this.alarmTriggered = false;
    this.alarmTime = '';
    clearInterval(this.intervalId); 
  }
}
