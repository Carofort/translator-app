import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatorComponent } from './components/translator.component';
import { SpeechRecognitionService } from './services/speech-recognition.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontend');

  constructor(public speech: SpeechRecognitionService) {}

  onMicClick(): void {
    if (this.speech.isListening()) {
      this.speech.stop();
    } else {
      this.speech.start();
    }
  }
}
