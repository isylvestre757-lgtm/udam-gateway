import * as dayjs from 'dayjs';
import { ITypeCotisation } from 'app/entities/type-cotisation/type-cotisation.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import locale from 'dayjs/locale/*';
import { IOperation } from '../operation/model/operation.model';
import { IAdhesion } from '../adhesion/adhesion.model';

export interface ICotisation {
  id?: number;
  // nbrMembre?: number | null;
  montant?: number | null;
  // totalAPayer?: number | null;
  dateDebut?: any | null;
  dateFin?: any | null;
  delaiObservation?: number | null;
  dateCotisation?: dayjs.Dayjs | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  ecritureComptable?: boolean | null;
  estPaye?: boolean | null;
  nbreJours?: number;
  adhesion?: IAdhesion;
  natureOperation?: string | null;
  renouvellement?: boolean | null;
  typeCotisation?: ITypeCotisation | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  beneficiaire?: ITypeBeneficiaire | null;
  operation?: IOperation | null;
}

export class Cotisation implements ICotisation {
  constructor(
    public id?: number,
    // public nbrMembre?: number | null,
    public montant?: number | null,
    // public totalAPayer?: number | null,
    public dateDebut?: any | null,
    public dateFin?: any | null,
    public delaiObservation?: number | null,
    public dateCotisation?: dayjs.Dayjs | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public ecritureComptable?: boolean | null,
    public estPaye?: boolean | null,
    public nbreJours?: number,
    public adhesion?: IAdhesion,
    public natureOperation?: string | null,
    public renouvellement?: boolean | null,
    public typeCotisation?: ITypeCotisation | null,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public beneficiaire?: ITypeBeneficiaire | null,
    public operation?: IOperation | null
  ) {}
}

export function getCotisationIdentifier(cotisation: ICotisation): number | undefined {
  return cotisation.id;
}
