import { ITypeService } from './type-service.model';
export interface IServiceOffert {
  id?: number;
  code?: string;
  libelle?: string;
  typeService?: ITypeService;
  isChecked?: boolean;
}

export class ServiceOffert implements IServiceOffert {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public typeService?: ITypeService,
    public isChecked?: boolean
  ) {}
}
