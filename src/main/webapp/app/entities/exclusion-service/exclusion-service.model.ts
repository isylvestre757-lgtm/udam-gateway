import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IExclusionService {
  id?: number;
  serviceOffert?: IServiceOffert;
  typeAssureur?: ITypeStructure;
  gestionnaire?: IStructure;
}

export class ExclusionService implements IExclusionService {
  constructor(
    public id?: number,
    public serviceOffert?: IServiceOffert,
    public typeAssureur?: ITypeStructure,
    public gestionnaire?: IStructure
  ) {}
}
