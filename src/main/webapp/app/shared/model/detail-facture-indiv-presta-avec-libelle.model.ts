export interface IDetailFactureIndivPrestaAvecLibelle {
  montant?: number;
  qteNbreJour?: number;
  mesure?: string;
  tauxCouverture?: number;
  partClient?: number;
  partAssureur?: number;
  prestation?: string;
}

export class DetailFactureIndivPrestaAvecLibelle implements IDetailFactureIndivPrestaAvecLibelle {
  constructor(
    public montant?: number,
    public qteNbreJour?: number,
    public mesure?: string,
    public tauxCouverture?: number,
    public partClient?: number,
    public partAssureur?: number,
    public prestation?: string
  ) {}
}
