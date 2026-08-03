import { Component, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatorComponent } from './components/translator.component';
import { SpeechRecognitionService } from './services/speech-recognition.service';
import { ApiService, TranslationResponse } from './services/api.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontend');

  // Usamos códigos ISO 639-1 estándar: 'es', 'en', 'de'.
  readonly targetLanguage = signal<'es' | 'en' | 'de'>('en');

  // Guarda la respuesta del backend para mostrarla en el output 
  readonly translationResult = signal<TranslationResponse | null>(null);
  readonly isTranslating = signal(false);
  
  constructor(
    public speech: SpeechRecognitionService,
    private api: ApiService // NUEVO
  ) {
    // effect() reacciona automáticamente cuando finishedSpeaking pasa a true.
    // Es el reemplazo moderno de suscribirse manualmente a un Observable para "reaccionar a cambios de estado".
    effect(() => {
      if (this.speech.finishedSpeaking() && this.speech.transcript().trim().length > 0) {
        this.sendToBackend(this.speech.transcript().trim());
      }
    });
  }

  onMicClick(): void {
    if (this.speech.isListening()) {
      this.speech.stop();
    } else {
      this.speech.start();
    }
  }

  // Selecciona el idioma destino al hacer clic en una bandera
  selectTargetLanguage(lang: 'es' | 'en' | 'de'): void {
    this.targetLanguage.set(lang);
  }

  // NUEVO: envía el texto transcrito al backend
  private sendToBackend(text: string): void {
    this.isTranslating.set(true);

    this.api.translate(text, this.targetLanguage()).subscribe({
      next: (response) => {
        this.translationResult.set(response);
        this.isTranslating.set(false);
        console.log('Traducción recibida:', response); // temporal, la Fase 7 la muestra en pantalla
      },
      error: (err) => {
        console.error('Error al traducir:', err);
        this.isTranslating.set(false);
      }
    });
  }
}
