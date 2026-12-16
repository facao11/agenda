import { Component, signal } from '@angular/core';
import { AdicionaContato } from './adiciona-contato/adiciona-contato';
import { Aniversariantes } from './aniversariantes/aniversariantes';
import { ExibeContatos } from './exibe-contatos/exibe-contatos';

@Component({
  selector: 'app-root',
  imports: [AdicionaContato, ExibeContatos, Aniversariantes],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Agenda de Contatos');
}
