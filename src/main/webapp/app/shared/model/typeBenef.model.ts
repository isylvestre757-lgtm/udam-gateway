import * as dayjs from 'dayjs';

export interface ITypeBenef {
  id?: number;
  code?: string | null;
  libelle?: string | null;

}

export class TypeBenef implements ITypeBenef {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    
  ) {}
}

