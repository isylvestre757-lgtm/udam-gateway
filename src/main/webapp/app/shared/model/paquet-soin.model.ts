export interface IPaquetSoin {
  id?: number;
  code?: string;
  libelle?: string;
  // isChecked?: boolean;
}

export class PaquetSoin implements IPaquetSoin {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string //  public isChecked?: boolean
  ) {}
}
