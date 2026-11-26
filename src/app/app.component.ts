
import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  @ViewChild('music') music!: ElementRef<HTMLAudioElement>;

  started = false;
  musicPlaying = false;
  letterOpened = false;
  activeSurprise = false;

  selectedPhoto = -1;

  reasons = [
    'Your beautiful smile makes my day.',
    'The way your voice makes me happy.',
    'Every conversation with you is special.',
    'You make ordinary moments magical.',
    'You are my favourite person.',
    'Simply because you are YOU. ❤️'
  ];

  revealedReasons: number[] = [];

  photos = [
    { src: 'assets/photos/photo1.jpeg', caption: 'A beautiful memory ❤️' },
    { src: 'assets/photos/photo2.jpeg', caption: 'My favourite smile 🌸' },
    { src: 'assets/photos/photo3.jpeg', caption: 'A moment to remember' },
    { src: 'assets/photos/photo4.jpeg', caption: 'Forever in my heart' }
  ];

  startJourney() {
    this.started = true;
    setTimeout(() => {
      document.getElementById('story')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  }

  toggleReason(index: number) {
    if (this.revealedReasons.includes(index)) {
      this.revealedReasons =
        this.revealedReasons.filter(i => i !== index);
    } else {
      this.revealedReasons = [...this.revealedReasons, index];
    }
  }

  async toggleMusic() {
    const audio = this.music?.nativeElement;
    if (!audio) return;

    try {
      if (this.musicPlaying) {
        audio.pause();
        this.musicPlaying = false;
      } else {
        await audio.play();
        this.musicPlaying = true;
      }
    } catch {
      this.musicPlaying = false;
      alert('Please add your romantic instrumental audio file.');
    }
  }

  openLetter() {
    this.letterOpened = !this.letterOpened;
  }

  showSurprise() {
    this.activeSurprise = !this.activeSurprise;
  }

  closePhoto() {
    this.selectedPhoto = -1;
  }
}
