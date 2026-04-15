export class Clienta {
  _id: string;
  nombre: string;
  edad: number | null;
  telefono: string;
  tecnicaFavorita: string;

  constructor(init?: Partial<Clienta>) {
    this._id             = init?._id ?? '';
    this.nombre          = init?.nombre ?? '';
    this.edad            = init?.edad ?? null;  
    this.telefono        = init?.telefono ?? '';
    this.tecnicaFavorita = init?.tecnicaFavorita ?? '';
  }}