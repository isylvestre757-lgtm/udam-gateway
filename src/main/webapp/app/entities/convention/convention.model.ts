import { IPrestataire } from 'app/shared/model/prestataire.model';
import * as dayjs from 'dayjs';

export interface IConvention {
  id?: number;
  dateInsert?: dayjs.Dayjs | null;
  dateEnregistrement?: dayjs.Dayjs | null;
  userInsertId?: number | null;
  caution?: number | null;
  etat?: boolean | null;
  // prestataireId?: number;
  prestataire?: IPrestataire | null;
  denomination?: string | null;
  libellePrestataire?: string | null;
  userUpdateId?: number | null;
  dateDebutPeriode?: dayjs.Dayjs | null;
  dateFinPeriode?: dayjs.Dayjs | null;
  structureAssureurId?: number;
  structurePrestataireId?: number;
  typeFacturation?: string | null;
}

export class Convention implements IConvention {
  constructor(
    public id?: number,
    public dateCreation?: dayjs.Dayjs | null,
    public dateInsert?: dayjs.Dayjs | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public caution?: number | null,
    public etat?: boolean | null,
    // public prestataireId?: number,
    public prestataire?: IPrestataire | null,
    public denomination?: string | null,
    public libellePrestataire?: string | null,
    public dateDebutPeriode?: dayjs.Dayjs | null,
    public dateFinPeriode?: dayjs.Dayjs | null,
    public structureAssureurId?: number,
    public structurePrestataireId?: number,
    public typeFacturation?: string | null
  ) {}
}

export function getConventionIdentifier(convention: IConvention): number | undefined {
  return convention.id;
}
