import { Moment } from 'moment';
export interface IDistrict {
  id?: number;
  dateInsert?: Moment;
  dateUpdate?: Moment;
  userInsert?: number;
  userUpdate?: number;
  code?: string;
  libelle?: string;
  structureId?: number;
  pyramideSanitaireId?: number;
  regionId?: number;
  departementId?: number;
  niveauId?: number;
}

export class District implements IDistrict {
  constructor(
    public id?: number,
    public dateInsert?: Moment,
    public dateUpdate?: Moment,
    public userInsert?: number,
    public userUpdate?: number,
    public code?: string,
    public libelle?: string,
    public structureId?: number,
    public pyramideSanitaireId?: number,
    public regionId?: number,
    public departementId?: number,
    public niveauId?: number
  ) {}
}
