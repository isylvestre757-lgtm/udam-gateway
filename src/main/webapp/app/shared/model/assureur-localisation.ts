export interface IAssureurLocalisation {
  id?: number;
  codeTypeStructure?: string;
  libelleTypeStructure?: string;
  categorieTypeStructure?: string;
}

export class AssureurLocalisation implements IAssureurLocalisation {
  constructor(
    public id?: number,
    public codeTypeStructure?: string,
    public libelleTypeStructure?: string,
    public categorieTypeStructure?: string
  ) {}
}
