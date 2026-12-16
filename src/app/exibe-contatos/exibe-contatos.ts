import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AgendaService } from '../model/agenda-service';
import { Contato } from '../model/contato';

@Component({
  selector: 'app-exibe-contatos',
  imports: [DatePipe],
  templateUrl: './exibe-contatos.html',
  styleUrl: './exibe-contatos.scss',
})
export class ExibeContatos {
  readonly #agendaService = inject(AgendaService);

  obterContatos(): Contato[] {
    return this.#agendaService.obterTodos();
  }

  remover(c: Contato): void {
    this.#agendaService.remover(c);
  }
}
