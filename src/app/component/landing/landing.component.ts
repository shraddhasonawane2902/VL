import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit, AfterViewInit {
  displayedText = '';
  fullText = "Hi Bbu... I made something special for you 💖";
  nicknames = ['Bbu 💕', 'Sugar 🍬', 'My Forever 💍'];
  currentNickname = '';
  nicknameIndex = 0;

  constructor(private audioService: AudioService) {}

  ngOnInit() {
    this.audioService.fadeIn();
    this.typeWriterEffect();
    this.rotateNicknames();
  }

  ngAfterViewInit() {
    document.addEventListener('pointermove', this.sparkleEffect);
  }

  typeWriterEffect() {
    let i = 0;
    const interval = setInterval(() => {
      if (i < this.fullText.length) {
        this.displayedText += this.fullText.charAt(i);
        i++;
      } else clearInterval(interval);
    }, 60);
  }

  rotateNicknames() {
    setInterval(() => {
      this.currentNickname = this.nicknames[this.nicknameIndex];
      this.nicknameIndex = (this.nicknameIndex + 1) % this.nicknames.length;
    }, 2000);
  }

  sparkleEffect(e: PointerEvent) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }

  heartBurst(event: MouseEvent) {
    for (let i = 0; i < 15; i++) {
      const heart = document.createElement('div');
      heart.innerText = '💖';
      heart.style.position = 'absolute';
      heart.style.left = event.clientX + 'px';
      heart.style.top = event.clientY + 'px';
      heart.style.fontSize = `${Math.random() * 20 + 15}px`;
      heart.style.pointerEvents = 'none';
      document.body.appendChild(heart);

      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * 100 + 50;

      heart.animate([
        { transform: 'translate(0,0)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`, opacity: 0 }
      ], { duration: 1000 + Math.random() * 500, easing: 'ease-out' });

      setTimeout(() => heart.remove(), 1500);
    }
  }
}
