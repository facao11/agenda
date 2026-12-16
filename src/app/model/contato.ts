export enum TipoContato {
  AMIGO = 'Amigo(a)',
  FAMILIA = 'Família',
  IFRN = 'IFRN',
  TRABALHO = 'Trabalho',
  OUTROS = 'Outros',
}

export class Contato {
  private _nome: string;
  private _telefone: string;
  private _email: string;
  private _aniversario: Date;
  private _tipo: TipoContato;

  constructor(
    nome: string,
    telefone: string,
    email: string,
    aniversario: Date,
    tipo: TipoContato = TipoContato.AMIGO,
  ) {
    this._nome = nome;
    this._telefone = telefone;
    this._email = email;
    this._aniversario = aniversario;
    this._tipo = tipo;
  }

  get nome(): string {
    return this._nome;
  }
  set nome(nome: string) {
    this._nome = nome;
  }

  get telefone(): string {
    return this._telefone;
  }
  set telefone(telefone: string) {
    this._telefone = telefone;
  }

  get email(): string {
    return this._email;
  }
  set email(email: string) {
    this._email = email;
  }

  get aniversario(): Date {
    return this._aniversario;
  }
  set aniversario(aniversario: Date) {
    this._aniversario = aniversario;
  }

  get tipo(): TipoContato {
    return this._tipo;
  }
  set tipo(tipo: TipoContato) {
    this._tipo = tipo;
  }
}
