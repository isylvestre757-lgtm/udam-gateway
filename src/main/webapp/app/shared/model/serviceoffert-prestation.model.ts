import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { IPrestationDTO } from 'app/shared/model/prestation.model';

export interface IServiceoffertPrestation {
  id?: number;
  serviceOffert?: IServiceOffert;
  prestation?: IPrestationDTO;
}

export class ServiceoffertPrestation implements IServiceoffertPrestation {
  constructor(public id?: number, public serviceOffert?: IServiceOffert, public prestation?: IPrestationDTO) {}
}
