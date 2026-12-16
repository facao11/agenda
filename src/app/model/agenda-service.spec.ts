import { TestBed } from '@angular/core/testing';
import { AgendaService } from './agenda-service';
import { Contato, TipoContato } from './contato';

describe('AgendaService', () => {
  let service: AgendaService;
  const novo = (email = 'ana@teste.com') =>
    new Contato('Ana', '84999999999', email, new Date(2000, 4, 10), TipoContato.AMIGO);

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgendaService);
  });

  it('adiciona e lista contatos', () => {
    expect(service.adicionar(novo())).toBe(true);
    expect(service.obterTodos().length).toBe(1);
  });

  it('não adiciona contato com e-mail repetido', () => {
    service.adicionar(novo());
    expect(service.existe(novo('ANA@teste.com'))).toBe(true);
    expect(service.adicionar(novo())).toBe(false);
    expect(service.obterTodos().length).toBe(1);
  });

  it('remove contato existente e rejeita inexistente', () => {
    const c = novo();
    service.adicionar(c);
    expect(service.remover(novo('outro@teste.com'))).toBe(false);
    expect(service.remover(c)).toBe(true);
    expect(service.obterTodos().length).toBe(0);
  });
});
