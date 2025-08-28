import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { IStructure } from 'app/shared/model/structure.model';
import * as dayjs from 'dayjs';

export interface IMutuelle {
  id?: number;
  populationCible?: number;
  populationTotale?: number;
  dateAgrement?: dayjs.Dayjs | null;
  numeroAgrement?: string;
  categorie?: ITableValeur;
  champIntervention?: ITableValeur;
  structureFaitiere?: IStructure;
  structure?: IStructure;
  typeOrganisation?: ITableValeur;
  photo?: string | null;
  photoContentType?: string | null;
}

export class Mutuelle implements IMutuelle {
  constructor(
    public id?: number,
    public populationCible?: number,
    public populationTotale?: number,
    public dateAgrement?: dayjs.Dayjs | null,
    public numeroAgrement?: string,
    public categorie?: ITableValeur,
    public champIntervention?: ITableValeur,
    public structureFaitiere?: IStructure,
    public structure?: IStructure,
    public typeOrganisation?: ITableValeur,
    public photo?: string | null,
    public photoContentType?: string | null
  ) {}
}
