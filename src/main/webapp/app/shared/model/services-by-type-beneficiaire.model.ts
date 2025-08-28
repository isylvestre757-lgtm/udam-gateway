export interface IIServicesByTypeBeneficiaire {
  paquetSoinsId?: number;
  paquetSoinsLibelle?: string;
  serviceId?: number;
  plafondActe?: number;
  tauxCouverture?: number;
}

export class IServicesByTypeBeneficiaire implements IServicesByTypeBeneficiaire {
  constructor(
    public paquetSoinsId?: number,
    public paquetSoinsLibelle?: string,
    public serviceId?: number,
    public plafondActe?: number,
    public tauxCouverture?: number
  ) {}
}
