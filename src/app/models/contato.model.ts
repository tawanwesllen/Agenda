export type TipoContato = 'Amigo' | 'Família' | 'Trabalho' | 'Outro';

export class Contato {
  private _nome: string;
  private _telefone: string;
  private _email: string;
  private _aniversario: string;
  private _tipo: TipoContato;

  constructor(nome: string, telefone: string, email: string, aniversario: string, tipo: TipoContato) {
    this._nome = nome;
    this._telefone = telefone;
    this._email = email;
    this._aniversario = aniversario;
    this._tipo = tipo;
  }
  get nome(): string { return this._nome; }
  get telefone(): string { return this._telefone; }
  get email(): string { return this._email; }
  get aniversario(): string { return this._aniversario; }
  get tipo(): TipoContato { return this._tipo; }

  set nome(valor: string) { this._nome = valor; }
  set telefone(valor: string) { this._telefone = valor; }
  set email(valor: string) { this._email = valor; }
  set aniversario(valor: string) { this._aniversario = valor; }
  set tipo(valor: TipoContato) { this._tipo = valor; }
}