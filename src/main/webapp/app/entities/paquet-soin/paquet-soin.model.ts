export interface IPaquetSoin {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  taux?: number | null;
  dateInsert?: any;
  userId?: number | null;
  isChecked?: boolean;
  typeStructureId?: number;
  structureId?: number;
}

export class PaquetSoin implements IPaquetSoin {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public taux?: number | null,
    public dateInsert?: any,
    public userId?: number | null,
    public isChecked?: boolean,
    public typeStructureId?: number,
    public structureId?: number
  ) {}
}

export function getPaquetSoinIdentifier(paquetSoin: IPaquetSoin): number | undefined {
  return paquetSoin.id;
}
