export interface IInfosAssureRechercheFactureIndiv {
  id?: number;
  codeAssure?: string;
  ina?: string;
  prenom?: string;
  nom?: string;
}

export class InfosAssureRechercheFactureIndiv implements IInfosAssureRechercheFactureIndiv {
  constructor(public id?: number, public codeAssure?: string, public ina?: string, public prenom?: string, public nom?: string) {}
}
