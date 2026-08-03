import { Component, inject } from '@angular/core';
import { SpeechRecognitionService } from '../services/speech-recognition.service';

@Component({
  selector: 'app-translator',
  standalone: true,
  imports: [],
  template: `
    <div class="p-4 bg-gray-100 rounded-lg">
      <h2 class="text-xl font-bold">Cinnamon Translate</h2>
      <!-- Tu contenido HTML / Tailwind CSS aquí -->
    </div>
  `,
})

export class TranslatorComponent {
  // Inyección moderna con inject() o por constructor, ambas válidas en Angular 21.
  // Como es 'public', el template puede leer sus signals directamente.
  private speechService = inject(SpeechRecognitionService);
  constructor(public speech: SpeechRecognitionService) {}

  onMicClick(): void {
    if (this.speech.isListening()) {
      this.speech.stop();
    } else {
      this.speech.start();
    }
  }
}