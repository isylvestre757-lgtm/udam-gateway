import { Moment } from 'moment';
// import { ILocalite } from 'app/shared/model/localite.model';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import * as dayjs from 'dayjs';

export interface ILocalite {
  id?: number;
  code?: string;
  libelle?: string;
  niveau?: number;
  insertDate?: dayjs.Dayjs | null;
  updateDate?: dayjs.Dayjs | null;
  insertUserId?: number;
  updateUserId?: number;
  version?: number;
  ordre?: number;
  estParDefaut?: boolean;
  // localiteRattachement?: ILocalite;
  //  pays?: ILocalite;
  type?: ITypeLocalite;
}

export class Localite implements ILocalite {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public niveau?: number,
    public insertDate?: dayjs.Dayjs | null,
    public updateDate?: dayjs.Dayjs | null,
    public insertUserId?: number,
    public updateUserId?: number,
    public version?: number,
    public ordre?: number,
    public estParDefaut?: boolean,
    //  public localiteRattachement?: ILocalite,
    //  public pays?: ILocalite,
    public type?: ITypeLocalite
  ) {
    this.estParDefaut = this.estParDefaut ?? false;
  }
}
