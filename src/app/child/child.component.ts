import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  @Input() timer: number = 1;
  @Output() timerStopped = new EventEmitter<number>();
  seconds: number = 0;
  intervalId: any = null;      

  start() {
    if (this.intervalId) {
      return;
    }
    this.intervalId = setInterval(() => {
      this.seconds++;
    }, this.timer * 1000);
  }

  stop() {
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.timerStopped.emit(this.seconds);
  }
}


