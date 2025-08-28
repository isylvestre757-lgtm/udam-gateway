import * as dayjs from 'dayjs';

export interface IInfosFactureDecompte {
  adhesionId?: number;
  nom?: string;
  prenom?: string;
  matricule?: string;
  dateAdhesion?: dayjs.Dayjs | null;
  montant?: number;
}

export class InfosFactureDecompte implements IInfosFactureDecompte {
  constructor(
    public adhesionId?: number,
    public nom?: string,
    public prenom?: string,
    public matricule?: string,
    public dateAdhesion?: dayjs.Dayjs | null,
    public montant?: number
  ) {}
}
