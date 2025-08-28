export interface IIdLibelleStructure {
  id?: number | null;
  libelle?: string | null;
}

export class IdLibelleStructure implements IIdLibelleStructure {
  constructor(public id?: number | null, public libelle?: string | null) {}
}
