import { ITypeBeneficiaire } from './type-beneficiaire.model';
import { IStructure } from './structure.model';
import { Convention } from './convention.model';

export interface IStructureTypeBeneficiaire {
  structure?: IStructure;
  typeBeneficiaires?: ITypeBeneficiaire[];
  convention?: Convention;
}

export class StructureTypeBeneficiaire implements IStructureTypeBeneficiaire {
  constructor(public structure?: IStructure, public typeBeneficiaires?: ITypeBeneficiaire[], public convention?: Convention) {}
}
