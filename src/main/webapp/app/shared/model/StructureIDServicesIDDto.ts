export interface IStructureIDServicesIDDto {
  servicesIds?: [] | null;
  structureId?: number | null;
}
export class StructureIDServicesIDDto implements IStructureIDServicesIDDto {
  constructor(public servicesIds?: [] | null, public structureId?: number | null) {}
}
