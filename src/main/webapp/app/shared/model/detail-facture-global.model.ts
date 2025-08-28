import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';

export interface IDetailFactureGlobal {
  id?: number;
  factureIndividuel?: IFactureIndividuel;
  factureGlobale?: IFactureGlobale;
}

export class DetailFactureGlobal implements IDetailFactureGlobal {
  constructor(public id?: number, public factureIndividuel?: IFactureIndividuel, public factureGlobale?: IFactureGlobale) {}
}
