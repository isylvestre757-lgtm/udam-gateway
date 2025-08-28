export interface IPrestationMontantDTO {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  tarifMin?: number | null;
  tarifMax?: number | null;
  estFixe?: boolean | null;
  estUnitaire?: boolean | null;
  idTarif?: number | null;
}

export class PrestationMontantDTO implements IPrestationMontantDTO {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public tarifMin?: number | null,
    public tarifMax?: number | null,
    public estFixe?: boolean | null,
    public estUnitaire?: boolean | null,
    public idTarif?: number | null
  ) {}
}
