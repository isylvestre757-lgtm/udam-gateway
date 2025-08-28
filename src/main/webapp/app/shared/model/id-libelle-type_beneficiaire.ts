export interface IIdLibelleTypeBeneficiaire {
  id?: number;
  code?: string;
  libelle?: string;
}

export class IdLibelleTypeBeneficiaire implements IIdLibelleTypeBeneficiaire {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
