import { IStructure } from './structure.model';
import { ITypeStructure } from './type-structure.model';

export interface IStructureTypeStructure {
  id?: number;
  structure?: IStructure;
  typeStructure?: ITypeStructure;
}

export class StructureTypeStructure implements IStructureTypeStructure {
  constructor(public id?: number, public structure?: IStructure, public typeStructure?: ITypeStructure) {}
}
