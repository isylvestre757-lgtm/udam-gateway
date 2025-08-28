export interface IDetailFactureIndivForfaitAvecLibelle {
  montant?: number;
  qteNbreJour?: number;
  mesure?: string;
  tauxCouverture?: number;
  partClient?: number;
  partAssureur?: number;
  forfait?: string;
}

export class DetailFactureIndivForfaitAvecLibelle implements IDetailFactureIndivForfaitAvecLibelle {
  constructor(
    public montant?: number,
    public qteNbreJour?: number,
    public mesure?: string,
    public tauxCouverture?: number,
    public partClient?: number,
    public partAssureur?: number,
    public forfait?: string
  ) {}
}
