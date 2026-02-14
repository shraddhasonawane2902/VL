import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {

  promises = [
    { text: "I promise to always call you Bbu with extra love 💕", opened: false },
    { text: "I promise to choose you every single day 💍", opened: false },
    { text: "I promise to annoy you but never leave you 😌", opened: false },
    { text: "I promise to support your dreams always 🌟", opened: false },
    { text: "I promise to hold your hand through everything 🤝", opened: false },
    { text: "I promise to be your safe place forever 🏡", opened: false },
    { text: "I promise to laugh with you till we grow old 😂", opened: false },
    { text: "I promise to love you louder every year 💖", opened: false },
    { text: "I promise to hug you tighter on bad days 🤗", opened: false },
    { text: "I promise to celebrate every small win of yours 🎉", opened: false },
    { text: "I promise to be your Sugar forever 🍬", opened: false },
    { text: "I promise that my heart will always belong to you ❤️", opened: false }
  ];

  openEnvelope(index: number) {
    this.promises[index].opened = true;
  }
}
