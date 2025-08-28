import * as dayjs from 'dayjs';
import { ICompteEcriture } from './etats-compte-ecriture.model';

export interface IEtatJournalComptable {
  lotLibelle?: string;
  libelleOperation?: string;
  dateInsert?: dayjs.Dayjs | null;
  nombre?: number;
  compteEcriture?: ICompteEcriture[];
}

export class EtatJournalComptable implements IEtatJournalComptable {
  constructor(
    public lotLibelle?: string,
    public libelleOperation?: string,
    public dateInsert?: dayjs.Dayjs | null,
    public nombre?: number,
    public compteEcriture?: ICompteEcriture[]
  ) {}
}
