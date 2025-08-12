import { Component } from '@angular/core';
import { DisplayComponent } from "../display/display.component";
import { TimerService } from '../timer.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-cronometro',
  imports: [DisplayComponent, ButtonComponent],
  templateUrl: './cronometro.component.html',
  styleUrl: './cronometro.component.css'
})
export class CronometroComponent {
  constructor(private timerService: TimerService){}

  start(){
    this.timerService.startAutoIncrement()
  }

  stop(){
    this.timerService.stopAutoIncrement()
  }

  reset(){
    this.timerService.resetAutoIncrement()
  }
}
