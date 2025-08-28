import { IOperation } from 'app/entities/operation/model/operation.model';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import * as dayjs from 'dayjs';

export const enum EtatRegistreAchat {
  IMPAYE = 'IMPAYE',
  PAYE = 'PAYE',
}

export interface IRegistreAchat {
  id?: number;
  structureAssureurId?: number;
  userIdInsert?: number;
  userIdUpdate?: number;
  dateEnregistrement?: dayjs.Dayjs | null;
  referenceFacture?: string;
  libelle?: string;
  description?: string;
  montant?: number;
  montantRestant?: number;
  etat?: EtatRegistreAchat;
  dateInsert?: dayjs.Dayjs | null;
  dateReception?: dayjs.Dayjs | null;
  prestataireId?: number;
  fournisseur?: string;
  categorieDepense?: ICategorieDepense;
  operation?: IOperation;
}

export class RegistreAchat implements IRegistreAchat {
  constructor(
    public id?: number,
    public structureAssureurId?: number,
    public userIdInsert?: number,
    public userIdUpdate?: number,
    public dateEnregistrement?: dayjs.Dayjs | null,
    public referenceFacture?: string,
    public libelle?: string,
    public description?: string,
    public montant?: number,
    public montantRestant?: number,
    public etat?: EtatRegistreAchat,
    public dateInsert?: dayjs.Dayjs | null,
    public dateReception?: dayjs.Dayjs | null,
    public prestataireId?: number,
    public fournisseur?: string,
    public categorieDepense?: ICategorieDepense,
    public operation?: IOperation
  ) {}
}
