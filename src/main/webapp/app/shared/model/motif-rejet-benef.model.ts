export interface IMotifRejetBenef {
  id?: number;
  code?: string;
  libelle?: string;
}

export class MotifRejetBenef implements IMotifRejetBenef {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
