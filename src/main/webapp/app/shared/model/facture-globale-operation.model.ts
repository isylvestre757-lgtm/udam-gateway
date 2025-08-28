import { IFactureGlobale } from 'app/entities/facture-globale/facture-globale.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface IFactureGlobaleOperation {
  factureGlobale?: IFactureGlobale;
  operation?: IOperation;
  nbreMois?: number;
}

export class FactureGlobaleOperation implements IFactureGlobaleOperation {
  constructor(public factureGlobale?: IFactureGlobale, public operation?: IOperation, public nbreMois?: number) {}
}
