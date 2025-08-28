export interface ICaisseOrBank {
  id?: number;
  libelle?: string;
  journalId?: number;
  typeMoyenPaiement?: string;
}

export class CaisseOrBank implements ICaisseOrBank {
  constructor(public id?: number, public libelle?: string, public journalId?: number, public typeMoyenPaiement?: string) {}
}
