export interface IPrestaionExclueConvention {
  id?: number;
  conventionId?: number;
  paquetId?: number;
  prestationId?: number;
}

export class PrestaionExclueConvention implements IPrestaionExclueConvention {
  constructor(public id?: number, public conventionId?: number, public paquetId?: number, public prestationId?: number) {}
}
