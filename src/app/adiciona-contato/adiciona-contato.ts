import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AgendaService } from '../model/agenda-service';
import { Contato, TipoContato } from '../model/contato';

@Component({
  selector: 'app-adiciona-contato',
  imports: [ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.scss',
})
export class AdicionaContato {
  readonly #agendaService = inject(AgendaService);
  readonly #fb = inject(FormBuilder);

  protected readonly tipos = Object.values(TipoContato);
  protected readonly mensagem = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  protected readonly formContato = this.#fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    telefone: ['', [Validators.required, Validators.minLength(8)]],
    email: ['', [Validators.required, Validators.email]],
    aniversario: ['', Validators.required],
    tipo: [TipoContato.AMIGO],
  });

  adicionar(): void {
    if (this.formContato.invalid) {
      this.formContato.markAllAsTouched();
      return;
    }
    const v = this.formContato.getRawValue();

    const [ano, mes, dia] = v.aniversario.split('-').map(Number);
    const contato = new Contato(
      v.nome.trim(),
      v.telefone.trim(),
      v.email.trim(),
      new Date(ano, mes - 1, dia),
      v.tipo,
    );

    if (this.#agendaService.adicionar(contato)) {
      this.mensagem.set({ tipo: 'success', texto: `${contato.nome} foi adicionado(a) à agenda.` });
      this.formContato.reset({ tipo: TipoContato.AMIGO });
    } else {
      this.mensagem.set({ tipo: 'danger', texto: 'Já existe um contato com esse e-mail.' });
    }
  }

  protected invalido(campo: 'nome' | 'telefone' | 'email' | 'aniversario'): boolean {
    const c = this.formContato.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }
}
