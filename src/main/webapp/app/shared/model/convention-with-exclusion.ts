import { ICategorie } from 'app/shared/model/categorie.model';
import { IInfosConventionPaquetBen } from './infos-convention-paquetBen.model';
import { IPrestaionExclueConvention } from './prestation-exclue-convention';
import { IInfosconvention } from './infos-convention.model';
import * as dayjs from 'dayjs';

export interface IConventionWithExclusion {
  infosConventionDto?: IInfosconvention;
  prestationExclueConventionDTOList?: IPrestaionExclueConvention[];
  dateInsert?: dayjs.Dayjs | null;
}

export class ConventionWithExclusion implements IConventionWithExclusion {
  constructor(public infosConventionDto?: IInfosconvention, public prestationExclueConventionDTOList?: IPrestaionExclueConvention[]) {}
}
