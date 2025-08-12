import { Component, Input, OnInit } from '@angular/core';
import { TimerService } from '../timer.service';

@Component({
  selector: 'app-display',
  imports: [],
  templateUrl: './display.component.html',
  styleUrl: './display.component.css'
})
export class DisplayComponent implements OnInit{
  count!: number
  constructor(private timerService: TimerService){}

  ngOnInit(): void {
    this.timerService.getCounterSubject().subscribe((value) => {
      this.count = value
    })
  }
  get formattedTime(): string {
    const hours = Math.floor(this.count / 3600);
    const minutes = Math.floor((this.count % 3600) / 60);
    const seconds = this.count % 60;

    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  }

  get formattedTimeCronometro(): string {
    const minutes = Math.floor(this.count / 60000);
    const seconds = Math.floor((this.count % 60000) / 1000);
    const milliseconds = this.count % 1000;

    return [
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0'),
      milliseconds.toString().padStart(3, '0')
    ].join(':');
  }
  
}
