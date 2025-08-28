export interface IInfosPrestataire {
  id?: number;
  codeStructure?: string;
  libelleStructure?: string;
  adresseStructure?: string;
  telephoneStructure?: string;
}

export class InfosPrestataire implements IInfosPrestataire {
  constructor(
    public id?: number,
    public codeStructure?: string,
    public libelleStructure?: string,
    public adresseStructure?: string,
    public telephoneStructure?: string
  ) {}
}
