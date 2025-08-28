import { IConventionForfait } from 'app/entities/convention-forfait/convention-forfait.model';
import { IConventionPaquetBen } from 'app/entities/convention-paquetBen/convention-paquetBen.model';
import { IServiceOffertConvention } from 'app/entities/service-offert-convention/service-offert-convention.model';
import * as dayjs from 'dayjs';
import { IInfosConventionForfait } from './infos-convention-forfait.model';
import { IInfosConventionPaquetBen } from './infos-convention-paquetBen.model';
import { IInfosServiceOffertConvention } from './infos-service-offert-convention.model';
import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { IUniteprestationPrestation } from './uniteprestation-prestation.model';

export interface IInfosconvention {
  id?: number;
  dateInsert?: dayjs.Dayjs | null;
  dateDebutPeriode?: dayjs.Dayjs | null;
  dateFinPeriode?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  userInsertId?: number | null;
  caution?: number | null;
  etat?: boolean | null;
  denomination?: string | null;
  structureAssureurId?: number;
  structurePrestataireId?: number;
  userUpdateId?: number;
  typeFacturation?: string | null;
  forfaitsChoisis?: IConventionForfait[];
  infosConventionForfait?: IInfosConventionForfait[];
  paquetBensChoisis?: IInfosConventionPaquetBen[] | IConventionForfait[];
  prestationChoisis?: IUniteprestationPrestation | null;
  uniteChoisis?: IPaquetSoinUnitePrestation | null;
  infosConventionPaquetBen?: IInfosConventionPaquetBen[];
}

export class infosConvention implements IInfosconvention {
  constructor(
    public dateInsert?: dayjs.Dayjs | null,
    public dateDebutPeriode?: dayjs.Dayjs | null,
    public dateFinPeriode?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public userInsertId?: number | null,
    public structureAssureurId?: number,
    public structurePrestataireId?: number,
    public userUpdateId?: number,
    public caution?: number | null,

    public prestationChoisis?: IUniteprestationPrestation | null,
    public uniteChoisis?: IPaquetSoinUnitePrestation | null,
    public etat?: boolean | null,
    public typeFacturation?: string | null,
    public denomination?: string | null,
    public serviceOffertsChoisis?: IServiceOffertConvention[],
    public infosConventionServiceOffert?: IInfosServiceOffertConvention[],
    public paquetBensChoisis?: IInfosConventionPaquetBen[] | IConventionForfait[],
    public infosConventionPaquetBen?: IInfosConventionPaquetBen[]
  ) {}
}
