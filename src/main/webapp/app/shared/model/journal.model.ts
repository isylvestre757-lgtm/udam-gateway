import { ICompte } from 'app/entities/compte/model/compte.model';
import { ITypeJournal } from 'app/entities/type-journal/model/type-journal.model';
import { ITypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';

export interface IJournal {
  id?: number;
  structureId?: number;
  intitule?: string;
  compte?: ICompte;
  typeJournal?: ITypeJournal;
  typeMoyenPaiement?: ITypeMoyenPaiement;
}

export class Journal implements IJournal {
  constructor(
    public id?: number,
    public structureId?: number,
    public intitule?: string,
    public compte?: ICompte,
    public typeJournal?: ITypeJournal,
    public typeMoyenPaiement?: ITypeMoyenPaiement
  ) {}
}
