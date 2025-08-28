import { IConvention } from 'app/entities/convention/convention.model';
import { IPaquetSoinServiceOffert } from 'app/entities/paquet-soin-service-offert/paquet-soin-service-offert.model';
export interface IServiceOffertConvention {
  id?: number;
  convention?: IConvention | null;
  paquetSoinServiceOffert?: IPaquetSoinServiceOffert | null;
  paquetId?: number | null;
  taux?: number | null;
  libellePaquet?: string | null;
  libellepaquetService?: string | null;
  libelleTypePaquetService?: string | null;

  isChecked?: boolean;
}

export class ServiceOffertConvention implements IServiceOffertConvention {
  constructor(
    public id?: number,
    public convention?: IConvention | null,
    public paquetSoinServiceOffert?: IPaquetSoinServiceOffert | null,
    public taux?: number | null,
    public paquetId?: number | null,
    public isChecked?: boolean
  ) {}
}

export function getServiceOffertConventionIdentifier(serviceOffertConvention: IServiceOffertConvention): number | undefined {
  return serviceOffertConvention.id;
}
