export interface IPrestataire {
  id?: number;
  codeStructure?: string;
  libelleStructure?: string;
  adresseStructure?: string;
  telephoneStructure?: string;
}

export class Prestataire implements IPrestataire {
  constructor(
    public id?: number,
    public codeStructure?: string,
    public libelleStructure?: string,
    public adresseStructure?: string,
    public telephoneStructure?: string
  ) {}
}
