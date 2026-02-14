import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-proposal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './propsal.component.html',
  styleUrls: ['./propsal.component.scss']
})
export class ProposalComponent {
  yesStyle: any = {};  // Yes button dynamic position
  noStyle: any = {};   // No button stays static

  moveYesButton() {
    const maxX = window.innerWidth - 140; // button width safe area
    const maxY = window.innerHeight - 60; // button height safe area

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    this.yesStyle = {
      position: 'absolute',
      top: newY + 'px',
      left: newX + 'px',
    };
  }
}
