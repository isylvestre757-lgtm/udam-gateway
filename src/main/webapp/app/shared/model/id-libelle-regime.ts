export interface IIdLibelleRegime {
  id?: number;
  code?: string;
  libelle?: string;
}

export class IdLibelleRegime implements IIdLibelleRegime {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
