import * as dayjs from 'dayjs';

export interface IMedicamentAvecTauxDTO {
  id?: number;
  nomCommercial?: string | null;
  dci?: string | null;
  dosage?: string | null;
  formePharmaceutique?: string | null;
  presentation?: string | null;
  prixPublic?: string | null;
  laboratoire?: string | null;
  numAutorisation?: string | null;
  dateAutorisation?: dayjs.Dayjs | null;
  tauxCouverture?: number | null;
  serviceOffertID?: number | null;
}
export class MedicamentAvecTauxDTO implements IMedicamentAvecTauxDTO {
  constructor(
    public id?: number,
    public nomCommercial?: string | null,
    public dci?: string | null,
    public dosage?: string | null,
    public formePharmaceutique?: string | null,
    public presentation?: string | null,
    public prixPublic?: string | null,
    public laboratoire?: string | null,
    public numAutorisation?: string | null,
    public dateAutorisation?: dayjs.Dayjs | null,
    public tauxCouverture?: number | null,
    public serviceOffertID?: number | null
  ) {}
}
