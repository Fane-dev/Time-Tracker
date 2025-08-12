import { Routes } from '@angular/router';
import { StopwatchComponent } from './stopwatch/stopwatch.component';
import { CronometroComponent } from './cronometro/cronometro.component';
import { TimerComponent } from './timer/timer.component';
import { SvegliaComponent } from './sveglia/sveglia.component';

export const routes: Routes = [
  {
    path: '', component: StopwatchComponent,
    children: [
      { path: '', redirectTo: 'cronometro', pathMatch: 'full' },
      { path: 'cronometro', component: CronometroComponent },
      { path: 'timer', component: TimerComponent },
      { path: 'sveglia', component: SvegliaComponent }
    ]
  }
];
