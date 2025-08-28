export interface IBeneficiaireSunu {
  id?: number;
  prenom?: string;
  nom?: string;
  telephone?: string;
  ordre?: number;
  codeAssure?: string;
  cotisationAJour?: boolean;
}

export class BeneficiaireSunu implements IBeneficiaireSunu {
  constructor(
    public id?: number,
    public prenom?: string,
    public nom?: string,
    public telephone?: string,
    public ordre?: number,
    public codeAssure?: string,
    public cotisationAJour?: boolean
  ) {}
}
