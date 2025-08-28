export interface IInfosAssureRechercheOrdonnance {
  id?: number;
  codeAssure?: string;
  ina?: string;
  prenom?: string;
  nom?: string;
}

export class InfosAssureRechercheOrdonnance implements IInfosAssureRechercheOrdonnance {
  constructor(public id?: number, public codeAssure?: string, public ina?: string, public prenom?: string, public nom?: string) {}
}
