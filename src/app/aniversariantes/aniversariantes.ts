import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AgendaService } from '../model/agenda-service';
import { Contato } from '../model/contato';

@Component({
  selector: 'app-aniversariantes',
  imports: [DatePipe],
  templateUrl: './aniversariantes.html',
  styleUrl: './aniversariantes.scss',
})
export class Aniversariantes {
  readonly #agendaService = inject(AgendaService);
  protected readonly hoje = new Date();

  obterAniversariantes(): Contato[] {
    const mes = this.hoje.getMonth();
    return this.#agendaService
      .obterTodos()
      .filter((c) => c.aniversario.getMonth() === mes)
      .sort((a, b) => a.aniversario.getDate() - b.aniversario.getDate());
  }
}
