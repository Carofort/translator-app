import { Injectable, signal } from '@angular/core';

interface SpeechRecognitionResult {
  transcript: string;
  isFinal: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SpeechRecognitionService {
  // signal(): estado reactivo moderno de Angular (desde v16+, ya estable en v21).
  // Reemplaza el patrón BehaviorSubject + async pipe para estado simple de UI.
  readonly isListening = signal(false);
  readonly transcript = signal('');       // texto final acumulado
  readonly interimTranscript = signal(''); // texto "en vivo" mientras se habla, aún no confirmado
  readonly error = signal<string | null>(null);
  readonly finishedSpeaking = signal(false);

  private recognition: any = null;

  // referencia al temporizador de silencio, para poder cancelarlo/reiniciarlo
  private silenceTimer: ReturnType<typeof setTimeout> | null = null;

  // duración del silencio antes de considerar terminada la frase
  private readonly SILENCE_DURATION_MS = 5000;

  constructor() {
    this.setupRecognition();
  }

  private setupRecognition(): void {
    // Chrome/Edge exponen esta API con prefijo 'webkit'; otros navegadores (Firefox) no la soportan aún.
    const SpeechRecognitionCtor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      this.error.set('Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge.');
      return;
    }

    this.recognition = new SpeechRecognitionCtor();

    // continuous = true: sigue escuchando después de una pausa corta,
    // en vez de detenerse tras la primera frase detectada.
    this.recognition.continuous = true;

    // interimResults = true: nos da resultados parciales mientras el usuario aún habla,
    // necesario para el requisito "mientras habla, se muestra el texto reconocido".
    this.recognition.interimResults = true;

    // Idioma por defecto
    this.recognition.lang = navigator.language || 'es-ES';

    // Evento que dispara el navegador cada vez que hay nuevo texto reconocido (parcial o final)
    this.recognition.onresult = (event: any) => {
      let interim = '';
      let final = this.transcript(); // partimos de lo que ya teníamos confirmado

      // event.results es una lista de resultados desde el índice donde se quedó la última vez
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript; 

        if (result.isFinal) {
          final += text + ' ';
        } else {
          interim += text;
        }
      }

      this.transcript.set(final);
      this.interimTranscript.set(interim);

      this.resetSilenceTimer();
    };

    this.recognition.onerror = (event: any) => {
      this.error.set(`Error de reconocimiento: ${event.error}`);
      this.isListening.set(false);
      this.clearSilenceTimer();
    };

    this.recognition.onend = () => {
      this.isListening.set(false);
      this.clearSilenceTimer();
    };
  }

  //reinicia el temporizador de 5s de silencio
  private resetSilenceTimer(): void {
    this.clearSilenceTimer();

    this.silenceTimer = setTimeout(() => {
      // Se cumplieron 5 segundos sin nueva actividad de voz → consideramos la frase terminada
      this.finishedSpeaking.set(true);
      this.stop();
    }, this.SILENCE_DURATION_MS);
  }

   private clearSilenceTimer(): void {
    if (this.silenceTimer !== null) {
      clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }

  start(): void {
    if (!this.recognition) return;

    // Reiniciamos el estado antes de cada nueva sesión de escucha
    this.transcript.set('');
    this.interimTranscript.set('');
    this.error.set(null);
    this.finishedSpeaking.set(false); // reiniciamos el flag al empezar una nueva escucha

    this.recognition.start();
    this.isListening.set(true);
  }

  stop(): void {
    if (!this.recognition) return;
    this.clearSilenceTimer(); // si el usuario detiene manualmente, cancelamos el timer pendiente
    this.recognition.stop();
    // onend se encargará de poner isListening en false
  }
}