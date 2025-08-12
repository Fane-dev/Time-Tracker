import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-timer',
  imports: [FormsModule, NgIf],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.css'
})
export class TimerComponent {
  hours: number = 0;
  minutes: number = 0;
  seconds: number = 0;
  durationInput: number = 0;
  remainingTime: number = 0;
  intervalId: any = null;
  isRunning: boolean = false;
  isStarted: boolean = false;

  startTimer() {
    if (this.remainingTime <= 0) {
      this.remainingTime = (this.hours * 3600 + this.minutes * 60 + this.seconds) * 1000;
    }

    if (this.remainingTime > 0 && !this.isRunning) {
      this.isRunning = true;
      this.isStarted = true;

      this.intervalId = setInterval(() => {
        this.remainingTime -= 1000;

        if (this.remainingTime <= 0) {
          this.remainingTime = 0;
          this.stopTimer();
          alert('⏰ Timer scaduto!');
        }
      }, 1000);
    }
  }

  pauseTimer() {
    this.stopTimer();
  }

  deleteTimer() {
    this.stopTimer();
    this.remainingTime = 0;
    this.isStarted = false; 
  }

  stopTimer() {
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.isRunning = false;
  }

  get formattedTime(): string {
    const totalSeconds = Math.floor(this.remainingTime / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, '0')}:` +
          `${minutes.toString().padStart(2, '0')}:` +
          `${seconds.toString().padStart(2, '0')}`;
  }

  increment(unit: 'hours' | 'minutes' | 'seconds') {
    if (unit === 'hours' && this.hours < 99) this.hours++;
    if (unit === 'minutes' && this.minutes < 59) this.minutes++;
    if (unit === 'seconds' && this.seconds < 59) this.seconds++;
  }

  decrement(unit: 'hours' | 'minutes' | 'seconds') {
    if (unit === 'hours' && this.hours > 0) this.hours--;
    if (unit === 'minutes' && this.minutes > 0) this.minutes--;
    if (unit === 'seconds' && this.seconds > 0) this.seconds--;
  }

}
