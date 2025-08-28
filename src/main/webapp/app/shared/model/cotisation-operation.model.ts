import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface ICotisationOperation {
  cotisation?: ICotisation;
  operation?: IOperation;
  nbreMois?: number;
}

export class CotisationOperation implements ICotisationOperation {
  constructor(public cotisation?: ICotisation, public operation?: IOperation, public nbreMois?: number) {}
}
