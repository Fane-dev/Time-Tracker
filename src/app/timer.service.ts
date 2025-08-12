import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Observable, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TimerService {
    private counterSubject = new BehaviorSubject<number>(0);
    private intervalId: any;

    getCounterSubject(): Observable<number> {
        return this.counterSubject.asObservable();
    }

    startAutoIncrement() {
        if (!this.intervalId) {
            this.intervalId = setInterval(() => {
            this.counterSubject.next(this.counterSubject.value + 10);
            }, 10);
        }
    }

    stopAutoIncrement() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    resetAutoIncrement(){
        this.counterSubject.next(0)
    }
}