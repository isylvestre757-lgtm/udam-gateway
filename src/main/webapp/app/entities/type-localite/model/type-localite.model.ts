import * as dayjs from 'dayjs';

export interface ITypeLocalite {
  id?: number;
  code?: string;
  libelle?: string;
  insertDate?: dayjs.Dayjs | null;
  updateDate?: dayjs.Dayjs | null;
  insertUserId?: number;
  updateUserId?: number;
  version?: number;
  ordre?: number;
  estParDefaut?: boolean;
}

export class TypeLocalite implements ITypeLocalite {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public insertDate?: dayjs.Dayjs | null,
    public updateDate?: dayjs.Dayjs | null,
    public insertUserId?: number,
    public updateUserId?: number,
    public version?: number,
    public ordre?: number,
    public estParDefaut?: boolean
  ) {
    this.estParDefaut = this.estParDefaut || false;
  }
}
