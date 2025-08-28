import { Moment } from 'moment';

export interface ITypeLocalite {
  id?: number;
  code?: string;
  libelle?: string;
  insertDate?: Moment;
  updateDate?: Moment;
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
    public insertDate?: Moment,
    public updateDate?: Moment,
    public insertUserId?: number,
    public updateUserId?: number,
    public version?: number,
    public ordre?: number,
    public estParDefaut?: boolean
  ) {
    this.estParDefaut = this.estParDefaut || false;
  }
}
