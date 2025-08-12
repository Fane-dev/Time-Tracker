import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { TimerService } from '../timer.service';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() text: string = '';
  @Input() someFunction!: () => void

  constructor(private timerService: TimerService){}
}
