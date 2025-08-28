import { IPrestationDTO } from 'app/shared/model/prestation.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IExclusionPrestation {
  id?: number;
  prestation?: IPrestationDTO;
  typeAssureur?: ITypeStructure;
  gestionnaire?: IStructure;
}

export class ExclusionPrestation implements IExclusionPrestation {
  constructor(
    public id?: number,
    public prestation?: IPrestationDTO,
    public typeAssureur?: ITypeStructure,
    public gestionnaire?: IStructure
  ) {}
}
