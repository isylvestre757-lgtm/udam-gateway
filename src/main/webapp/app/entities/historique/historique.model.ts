import * as dayjs from 'dayjs';

export interface IHistorique {
  id?: number;
  beneficiaire?: string | null;
  beneficiaireId?: number | null;
  dateAjout?: dayjs.Dayjs | null;
  structureId?: number | null;
  groupeAdhesion?: string | null;
  dateDebutC?: any | null;
  dateFinC?: any | null;
  statut?: string | null;
}

export class Historique implements IHistorique {
  constructor(
    public id?: number,
    public beneficiaire?: string | null,
    public beneficiaireId?: number | null,
    public dateAjout?: dayjs.Dayjs | null,
    public structureId?: number | null,
    public groupeAdhesion?: string | null,
    public dateDebutC?: any | null,
    public dateFinC?: any | null,
    public statut?: string | null
  ) {}
}

export function getHistoriqueIdentifier(historique: IHistorique): number | undefined {
  return historique.id;
}
