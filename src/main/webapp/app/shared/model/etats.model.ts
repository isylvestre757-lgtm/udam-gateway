import * as dayjs from 'dayjs';

export interface IEtat {
  libelleOperation?: string;
  dateInsert?: dayjs.Dayjs | null;
  numeroCompte?: string;
  libelleCompte?: string;
  debit?: string;
  credit?: string;
}

export class Etat implements IEtat {
  constructor(
    public libelleOperation?: string,
    public dateInsert?: dayjs.Dayjs | null,
    public numeroCompte?: string,
    public libelleCompte?: string,
    public debit?: string,
    public credit?: string
  ) {}
}
