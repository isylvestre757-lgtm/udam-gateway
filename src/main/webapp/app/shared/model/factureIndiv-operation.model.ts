import { IFactureIndiv } from 'app/entities/facture-indiv/facture-indiv.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface IFactureIndivOperation {
  factureIndiv?: IFactureIndiv;
  operation?: IOperation;
}

export class FactureIndivOperation implements IFactureIndivOperation {
  constructor(public factureIndiv?: IFactureIndiv, public operation?: IOperation) {}
}
