import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { PrestationDTO } from './prestation.model';

export interface IDetailFactureIndivPresta {
  id?: number;
  montant?: number;
  quantite?: number;
  mesure?: string;
  tauxCouverture?: number;
  prestationId?: number;
  prestation?: PrestationDTO;
  factureIndividuel?: IFactureIndividuel;
}

export class DetailFactureIndivPresta implements IDetailFactureIndivPresta {
  constructor(
    public id?: number,
    public montant?: number,
    public quantite?: number,
    public mesure?: string,
    public tauxCouverture?: number,
    public prestationId?: number,
    public prestation?: PrestationDTO,
    public factureIndividuel?: IFactureIndividuel
  ) {}
}
