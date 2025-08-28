import { ICompte } from 'app/entities/compte/model/compte.model';
import { IExercice } from 'app/entities/exercice/model/exercice.model';
import { IJournal } from 'app/entities/journal/model/journal.model';
import { ITypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { IMotifAnnulationOperation } from 'app/shared/model/motif-annulation-operation.model';
import * as dayjs from 'dayjs';
import { Moment } from 'moment';
import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { ICaisse } from 'app/shared/model/caisse.model';

export interface IOperation {
  id?: number;
  code?: string;
  typePiece?: ITypePiece;
  numeroPiece?: string;
  montant?: number;
  dateHeureInsert?: dayjs.Dayjs | null;
  userInsert?: number;
  moyenPaiementId?: number;
  estComptabilisee?: boolean;
  estAnnulee?: boolean;
  libelle?: string;
  structureId?: number;
  natureOperation?: INatureOperation;
  typeMoyenPaiement?: ITypeMoyenPaiement;
  sousComptePrinc?: ICompte;
  sousCompteSecond?: ICompte;
  journal?: IJournal;
  exercice?: IExercice;
  dateOperation?: dayjs.Dayjs;
  dateAnnulation?: dayjs.Dayjs;
  observation?: string;
  motifAnnulationOperation?: IMotifAnnulationOperation;
  typeMoyenPaiementSelected?: string;
}

export class Operation implements IOperation {
  constructor(
    public id?: number,
    public code?: string,
    public typePiece?: ITypePiece,
    public numeroPiece?: string,
    public montant?: number,
    public dateHeureInsert?: dayjs.Dayjs,
    public userInsert?: number,
    public moyenPaiementId?: number,
    public estComptabilisee?: boolean,
    public estAnnulee?: boolean,
    public libelle?: string,
    public structureId?: number,
    public natureOperation?: INatureOperation,
    public typeMoyenPaiement?: ITypeMoyenPaiement,
    public sousComptePrinc?: ICompte,
    public sousCompteSecond?: ICompte,
    public journal?: IJournal,
    public exercice?: IExercice,
    public dateOperation?: dayjs.Dayjs,
    public dateAnnulation?: dayjs.Dayjs,
    public observation?: string,
    public motifAnnulationOperation?: IMotifAnnulationOperation,
    public typeMoyenPaiementSelected?: string
  ) {
    this.estComptabilisee = this.estComptabilisee ?? false;
    this.estAnnulee = this.estAnnulee ?? false;
  }
}
