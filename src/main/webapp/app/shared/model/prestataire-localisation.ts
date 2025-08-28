export interface IPrestataireLocalisation {
  id?: number;
  codeStructure?: string;
  libelleStructure?: string;
  adresseStructure?: string;
  telephoneStructure?: string;
  region?: string;
  departement?: string;
  commune?: string;
}

export class PrestataireLocalisation implements IPrestataireLocalisation {
  constructor(
    public id?: number,
    public codeStructure?: string,
    public libelleStructure?: string,
    public adresseStructure?: string,
    public telephoneStructure?: string,
    public region?: string,
    public departement?: string,
    public commune?: string
  ) {}
}
