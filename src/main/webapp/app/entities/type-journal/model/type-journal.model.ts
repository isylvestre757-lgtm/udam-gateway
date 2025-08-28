export interface ITypeJournal {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypeJournal implements ITypeJournal {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
