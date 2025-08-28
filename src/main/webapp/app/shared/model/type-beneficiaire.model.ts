export interface ITypeBeneficiaire {
  id?: number;
  code?: string;
  libelle?: string;
  structureId?: number;
  montantPhoto?: number;
  estFe?: boolean | null;
  estGratuit?: boolean | null;
  montantSubPhoto?: number;
  typeStructureId?: number;
  montantCotisation?: number;
  montantSubCotisation?: number;
  montantDroitAdhesion?: number;
  montantSubDroitAdhesion?: number;
  montantTicketModerateur?: number;
  montantSubTicketModerateur?: number;
  periodeObservation?: number;
  photo?: string | null;
  photoContentType?: string | null;
  //typeSubvention?: TypeSubvention;
}

export class TypeBeneficiaire implements ITypeBeneficiaire {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public structureId?: number,
    public montantPhoto?: number,
    public estFe?: boolean | null,
    public estGratuit?: boolean | null,
    public montantSubPhoto?: number,
    public typeStructureId?: number,
    public montantCotisation?: number,
    public montantSubCotisation?: number,
    public montantDroitAdhesion?: number,
    public montantSubDroitAdhesion?: number,
    public photo?: string | null,
    public photoContentType?: string | null,
    public montantTicketModerateur?: number,
    public montantSubTicketModerateur?: number,
    public periodeObservation?: number // public typeSubvention?: TypeSubvention
  ) {}
}
