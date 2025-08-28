import { PrestationDTO } from './prestation.model';
import { IPrestationProduitStock } from './prestation-produit-stock.model';

export interface IPrestationChoisie {
  prestation: PrestationDTO;
  montant?: number;
  montantMax?: number;
  montantMin?: number;
  qteNbreJour?: number | null;
  mesure?: string;
  tauxCouverture?: number;
  partClient?: number;
  partAssureur?: number;
  produits?: IPrestationProduitStock[];
  // references?: string[];
}

export class PrestationChoisie implements IPrestationChoisie {
  constructor(
    public prestation: PrestationDTO,
    public montant?: number,
    public montantMax?: number,
    public montantMin?: number,
    public qteNbreJour?: number,
    public mesure?: string,
    public tauxCouverture?: number,
    public partClient?: number,
    public partAssureur?: number,
    public produits?: IPrestationProduitStock[] // public references?: string[]
  ) {}
}
