export interface IInfosRegimeAdhesion {
  idAssure?: number;

  codeAssure?: string;

  typeBeneficiaireId?: number;

  typeBeneficiaire?: string;

  structureId?: number;

  regimeId?: number;

  regime?: string;

  codeRegime?: string;
}

export class InfosRegimeAdhesion implements IInfosRegimeAdhesion {
  constructor(
    public idAssure?: number,
    public codeAssure?: string,
    public typeBeneficiaireId?: number,
    public typeBeneficiaire?: string,
    public structureId?: number,
    public regimeId?: number,
    public regime?: string,
    public codeRegime?: string
  ) {}
}
