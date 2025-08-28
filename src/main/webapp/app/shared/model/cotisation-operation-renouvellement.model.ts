import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface ICotisationOperationRenouvellement {
  cotisation?: ICotisation;
  operation?: IOperation;
  nbreMois?: number;
  dateDebut?: any;
  dateFin?: any;
}

export class CotisationOperationRenouvellement implements ICotisationOperationRenouvellement {
  constructor(
    public cotisation?: ICotisation,
    public operation?: IOperation,
    public nbreMois?: number,
    public dateDebut?: any,
    public dateFn?: any
  ) {}
}
