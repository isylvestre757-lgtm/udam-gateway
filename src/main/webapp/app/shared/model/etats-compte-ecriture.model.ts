export interface ICompteEcriture {
  compteNumero?: string;
  compteLibelle?: string;
  debit?: string;
  credit?: string;
  lotLibelle?: string;
}

export class CompteEcriture implements ICompteEcriture {
  constructor(
    public id?: number,
    public compteNumero?: string,
    public compteLibelle?: string,
    public debit?: string,
    public credit?: string,
    public lotLibelle?: string
  ) {}
}
