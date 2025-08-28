import { IRegistreAchat } from 'app/entities/registre-achat/model/registre-achat.model';
import * as dayjs from 'dayjs';

export const enum MoyentPaiementAchat {
  CAISSE = 'CAISSE',
  BANQUE = 'BANQUE',
  VIREMENT = 'VIREMENT',
}

export interface IPaiementAchat {
  id?: number;
  datePaiement?: dayjs.Dayjs | null;
  referencePaiement?: string;
  montant?: number;
  montantRestant?: number;
  registreAchat?: IRegistreAchat;
  moyenPaiment?: MoyentPaiementAchat;
  dateInsert?: dayjs.Dayjs | null;
}

export class PaiementAchat implements IPaiementAchat {
  constructor(
    public id?: number,
    public datePaiement?: dayjs.Dayjs | null,
    public referencePaiement?: string,
    public montant?: number,
    public montantRestant?: number,
    public registreAchat?: IRegistreAchat,
    public moyenPaiment?: MoyentPaiementAchat,
    public dateInsert?: dayjs.Dayjs | null
  ) {}
}
