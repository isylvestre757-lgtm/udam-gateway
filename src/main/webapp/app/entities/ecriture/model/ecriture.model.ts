import { ICompte } from 'app/entities/compte/model/compte.model';
import { IJournal } from 'app/entities/journal/model/journal.model';
import { IOperation } from 'app/entities/operation/model/operation.model';

export interface IEcriture {
  id?: number;
  libelle?: string;
  debit?: string;
  credit?: string;
  journal?: IJournal;
  operation?: IOperation;
  compte?: ICompte;
}

export class Ecriture implements IEcriture {
  constructor(
    public id?: number,
    public libelle?: string,
    public debit?: string,
    public credit?: string,
    public journal?: IJournal,
    public operation?: IOperation,
    public compte?: ICompte
  ) {}
}
