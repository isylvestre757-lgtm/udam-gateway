import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface IAdhesionOperation {
  adhesion?: IAdhesion;
  operation?: IOperation;
}

export class AdhesionOperation implements IAdhesionOperation {
  constructor(public adhesion?: IAdhesion, public operation?: IOperation) {}
}
