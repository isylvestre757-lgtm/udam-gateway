import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IConvention } from '../convention/convention.model';
import { IPrestation } from '../forfait/prestation.model';
import { IPaquetSoinUnitePrestation } from '../paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';

export interface IConventionPaquetBen {
  id?: number;
  paquetBenId?: number;
  libellePaquetBen?: string | null;
  prestationChoisis?: IUniteprestationPrestation | null;
  code?: string | null;
  montant?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  convention?: IConvention | null;
  isChecked?: boolean | null;
}

export class ConventionPaquetBen implements IConventionPaquetBen {
  constructor(
    public id?: number,
    public paquetBenId?: number,
    public libellePaquetBen?: string | null,
    public code?: string | null,
    public montant?: number,
    public taux?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public convention?: IConvention | null,

    public prestationChoisis?: IUniteprestationPrestation | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getConventionPaquetBenIdentifier(conventionPaquetBen: IConventionPaquetBen): number | undefined {
  return conventionPaquetBen.id;
}
