import { Injectable, signal } from '@angular/core';
import { Contato } from './contato';

@Injectable({
  providedIn: 'root',
})
export class AgendaService {
  readonly #contatos = signal<Contato[]>([]);

  existe(c: Contato): boolean {
    const email = c.email.trim().toLowerCase();
    const encontrado = this.#contatos().find(
      (x) => x.email.trim().toLowerCase() === email,
    );
    return encontrado !== undefined;
  }

  adicionar(c: Contato): boolean {
    if (!c || this.existe(c)) {
      return false;
    }
    this.#contatos.update((lista) => [...lista, c]);
    return true;
  }

  remover(c: Contato): boolean {
    const copia = [...this.#contatos()];
    const indice = copia.indexOf(c);
    if (indice < 0) {
      return false;
    }
    copia.splice(indice, 1);
    this.#contatos.set(copia);
    return true;
  }

  obterTodos(): Contato[] {
    return [...this.#contatos()];
  }
}
