export interface IMotifRejetFacture {
  id?: number;
  code?: string;
  libelle?: string;
}

export class MotifRejetFacture implements IMotifRejetFacture {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
