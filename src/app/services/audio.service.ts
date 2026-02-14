import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AudioService {
  private audio: HTMLAudioElement;

  constructor() {
    this.audio = new Audio('romantic.mp3'); // put your music file here
    this.audio.loop = true;
    this.audio.volume = 0;
  }

  fadeIn(duration: number = 3000) {
    this.audio.play();
    const step = 0.01;
    const intervalTime = duration * step;
    let vol = 0;
    const interval = setInterval(() => {
      vol += step;
      if (vol >= 1) {
        vol = 1;
        clearInterval(interval);
      }
      this.audio.volume = vol;
    }, intervalTime);
  }
}
