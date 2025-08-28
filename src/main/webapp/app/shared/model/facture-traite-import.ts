export interface IFactureTraiteImp {
  datePrisEnCharge?: string | null;
  prenom?: string | null;
  nom?: string | null;
  codeAssure?: string | null;
  typeAssure?: string | null;
  numeroLettreGaranti?: number | null;
  numeroEnregistrement?: number | null;
  sexe?: string | null;
  adresse?: string | null;
  telephone?: string | null;
  service?: string | null;
  acte?: string | null;
  prixUnitaire?: number | null;
  nombre?: number | null;
  ticketModerarteur?: number | null;
  tierPayant?: number | null;
}

export class FactureGlobalTraitePdf implements IFactureTraiteImp {
  constructor(
    public datePrisEnCharge?: string | null,
    public prenom?: string | null,
    public nom?: string | null,
    public codeAssure?: string | null,
    public typeAssure?: string | null,
    public numeroLettreGaranti?: number | null,
    public numeroEnregistrement?: number | null,
    public sexe?: string | null,
    public adresse?: string | null,
    public telephone?: string | null,
    public service?: string | null,
    public acte?: string | null,
    public prixUnitaire?: number | null,
    public nombre?: number | null,
    public ticketModerarteur?: number | null,
    public tierPayant?: number | null
  ) {}
}
