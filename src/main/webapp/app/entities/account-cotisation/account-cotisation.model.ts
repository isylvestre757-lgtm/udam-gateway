import * as dayjs from 'dayjs';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';

export interface IAccountCotisation {
  id?: number;
  montant?: number | null;
  dateEnregistrement?: dayjs.Dayjs | null;
  typeCotisation?: string | null;
  adhesion?: IAdhesion;
}

export class AccountCotisation implements IAccountCotisation {
  constructor(
    public id?: number,
    public montant?: number | null,
    public dateEnregistrement?: dayjs.Dayjs | null,
    public typeCotisation?: string | null,
    public adhesion?: IAdhesion
  ) {}
}

export function getAccountCotisationIdentifier(accountCotisation: IAccountCotisation): number | undefined {
  return accountCotisation.id;
}
