import { ICompteSchema } from 'app/entities/compte-schema/model/compte-schema.model';
import { INatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';

export interface ISchemaComptable {
  id?: number;
  mouvement?: string;
  natureOperation?: INatureOperation;
  compteSchema?: ICompteSchema;
}

export class SchemaComptable implements ISchemaComptable {
  constructor(
    public id?: number,
    public mouvement?: string,
    public natureOperation?: INatureOperation,
    public compteSchema?: ICompteSchema
  ) {}
}
