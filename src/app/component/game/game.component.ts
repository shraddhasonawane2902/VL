import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Question {
  question: string;
  options: string[];
  answer: string;
}

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss'],
})
export class GameComponent {
  score = 0;
  currentIndex = 0;
  message = '';

  questions: Question[] = [
    {
      question: "When did we first say 'Yes'?",
      options: ['27 July', '27 May', '27 June', '27 August'],
      answer: '27 June',
    },
    {
      question: "What's my favorite snack?",
      options: [
        'Panipuri',
        'Chocolates',
        'Anything with extra cheese',
        'Pizza',
      ],
      answer: 'Panipuri',
    },
    {
      question: 'Which movie did we watch together first?',
      options: ['Zootopia 2', 'Metro In Dino', 'Tere Ishq Mein', 'Narsimha'],
      answer: 'Metro In Dino',
    },
    {
      question: "What's my cute nickname for you?",
      options: ['Bbu', 'Sugar', 'Baby', 'Mine'],
      answer: 'Bbu',
    },
    {
      question: "What's my favorite color?",
      options: ['Red', 'Blue', 'Purple', 'Green'],
      answer: 'Purple',
    },
  ];

  get currentQuestion() {
    return this.questions[this.currentIndex];
  }

  selectOption(option: string, event: MouseEvent) {
    if (option === this.currentQuestion.answer) {
      this.score++;
      this.heartBurst(event);
    }
    this.nextQuestion();
  }

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex >= this.questions.length) {
      this.message = `You finished the quiz! Your score: ${this.score} 💖`;
    }
  }

  heartBurst(event: MouseEvent) {
    for (let i = 0; i < 12; i++) {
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

      heart.animate(
        [
          { transform: 'translate(0,0)', opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
            opacity: 0,
          },
        ],
        { duration: 1000 + Math.random() * 500, easing: 'ease-out' },
      );

      setTimeout(() => heart.remove(), 1500);
    }
  }
}
