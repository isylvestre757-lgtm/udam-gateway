export interface IAdherantApi {
  mois?: string;
  nombre?: number;
}

export class AdherantApi implements IAdherantApi {
  constructor(public mois?: string, public nombre?: number) {}
}
