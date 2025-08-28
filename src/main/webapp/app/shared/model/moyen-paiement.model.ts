export interface IMoyenPaiement {
  id?: number;
  code?: string;
  libelle?: string;
}

export class MoyenPaiement implements IMoyenPaiement {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
