export interface IPrestationAvecTauxDTO {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  codeOrigine?: string | null;
  codeFamille?: string | null;
  codeSousFamille?: string | null;
  cotation?: string | null;
  categorie?: string | null;
  valeurCotation?: string | null;
  kAnesthesie?: string | null;
  codeDepotPrincipal?: string | null;
  prix?: number | null;
  prixFixe?: boolean | null;
  tauxCouverture?: number | null;
  serviceOffertID?: number | null;
}

export class PrestationAvecTauxDTO implements IPrestationAvecTauxDTO {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public codeOrigine?: string | null,
    public codeFamille?: string | null,
    public codeSousFamille?: string | null,
    public cotation?: string | null,
    public categorie?: string | null,
    public valeurCotation?: string | null,
    public kAnesthesie?: string | null,
    public codeDepotPrincipal?: string | null,
    public prix?: number | null,
    public prixFixe?: boolean | null,
    public tauxCouverture?: number | null,
    public serviceOffertID?: number | null
  ) {}
}
