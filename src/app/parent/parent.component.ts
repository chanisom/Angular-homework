import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent,NgIf],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  totalSeconds: number = 0;
  showSummary: boolean = false;


  onTimerStopped(seconds: number) {
    this.showSummary = true;
    this.totalSeconds = seconds;
  }

}
