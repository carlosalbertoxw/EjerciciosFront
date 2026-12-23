// Crear tus propios pipes
// -----------------------
// Un pipe es una clase con el decorador @Pipe y un método transform(), que
// recibe el valor (y las opciones) y devuelve lo que se va a mostrar:
//
//     @Pipe({ name: 'truncar' })
//     export class TruncarPipe implements PipeTransform {
//       transform(texto: string, largo = 20) { ... }
//     }
//
//     {{ descripcion | truncar: 30 }}
//
// Los pipes son "puros": Angular solo vuelve a ejecutar transform() si cambia
// el valor de entrada. Por eso son más eficientes que llamar a un método de la
// clase desde la plantilla.
//
// En un proyecto real cada pipe va en su archivo:  ng generate pipe truncar
//
// Reto: crea un pipe que oculte un teléfono salvo sus 4 últimos números.
import { Component, Pipe, PipeTransform, signal } from '@angular/core';

@Pipe({ name: 'truncar' })
export class TruncarPipe implements PipeTransform {
  transform(texto: string, largo = 20, final = '…'): string {
    return texto.length <= largo ? texto : texto.slice(0, largo).trimEnd() + final;
  }
}

@Pipe({ name: 'iniciales' })
export class InicialesPipe implements PipeTransform {
  transform(nombre: string): string {
    return nombre
      .split(' ')
      .filter((palabra) => palabra.length > 0)
      .map((palabra) => palabra[0].toUpperCase())
      .join('');
  }
}

@Pipe({ name: 'tiempoRelativo' })
export class TiempoRelativoPipe implements PipeTransform {
  transform(minutos: number): string {
    if (minutos < 1) return 'ahora mismo';
    if (minutos < 60) return `hace ${minutos} min`;
    const horas = Math.floor(minutos / 60);
    if (horas < 24) return `hace ${horas} h`;
    const dias = Math.floor(horas / 24);
    return dias === 1 ? 'ayer' : `hace ${dias} días`;
  }
}

@Component({
  selector: 'app-pipe-personalizado',
  imports: [TruncarPipe, InicialesPipe, TiempoRelativoPipe],
  template: `
    <label>
      Escribe un nombre completo:
      <input [value]="nombre()" (input)="cambiarNombre($event)" />
    </label>
    <p>
      Iniciales: <strong>{{ nombre() | iniciales }}</strong> · Truncado a 10:
      <strong>{{ nombre() | truncar: 10 }}</strong>
    </p>

    @for (comentario of comentarios; track comentario.id) {
      <div class="tarjeta">
        <strong>{{ comentario.autor | iniciales }}</strong> ·
        <span class="concepto">{{ comentario.minutos | tiempoRelativo }}</span>
        <p>{{ comentario.texto | truncar: 40 }}</p>
      </div>
    }
  `,
})
export class PipePersonalizado {
  readonly nombre = signal('Ana María López');
  readonly comentarios = [
    { id: 1, autor: 'Luis Pérez', minutos: 0, texto: '¡Muy buen ejercicio!' },
    {
      id: 2,
      autor: 'Sara Gómez',
      minutos: 35,
      texto: 'Los pipes personalizados son más fáciles de lo que pensaba, gracias.',
    },
    {
      id: 3,
      autor: 'Marco Ruiz',
      minutos: 1500,
      texto: 'No entendí la parte de las opciones del pipe, ¿me ayudan?',
    },
  ];

  cambiarNombre(evento: Event) {
    this.nombre.set((evento.target as HTMLInputElement).value);
  }
}
