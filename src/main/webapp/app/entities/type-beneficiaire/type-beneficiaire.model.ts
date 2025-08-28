import * as dayjs from 'dayjs';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { ICategorie } from 'app/shared/model/categorie.model';

export interface ITypeBeneficiaire {
  id?: number;
  code?: string | null;
  estFe?: boolean | null;
  estGratuit?: boolean | null;
  genre?: string | null;
  libelle?: string | null;
  structureId?: number | null;
  typeStructureId?: number | null;
  montantCotisation?: number;
  montantDroitAdhesion?: number;
  periodeObservation?: number;
  dateEnregistrement?: dayjs.Dayjs | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: any;
  dateUpdate?: dayjs.Dayjs | null;
  photo?: string | null;
  photoContentType?: string | null;
  categorieTB?: ICategorie | null;
  categorieTBId?: ICategorie | null;
  paquetSoin?: IPaquetSoin | null;
}

export class TypeBeneficiaire implements ITypeBeneficiaire {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public estFe?: boolean | null,
    public estGratuit?: boolean | null,
    public genre?: string | null,
    public structureId?: number | null,
    public typeStructureId?: number | null,
    public userInsertId?: number | null,
    public montantCotisation?: number,
    public montantDroitAdhesion?: number,
    public periodeObservation?: number,
    public dateEnregistrement?: dayjs.Dayjs | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public photo?: string | null,
    public photoContentType?: string | null,
    public categorieTB?: ICategorie | null,
    public paquetSoin?: IPaquetSoin | null
  ) {}
}

export function getTypeBeneficiaireIdentifier(typeBeneficiaire: ITypeBeneficiaire): number | undefined {
  return typeBeneficiaire.id;
}
