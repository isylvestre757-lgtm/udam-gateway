export interface IPrestation {
  id?: number;
  code?: string;
  libelle?: string;
  isChecked?: boolean;
}

export class Prestation implements IPrestation {
  constructor(public id?: number, public code?: string, public libelle?: string, public isChecked?: boolean) {}
}
