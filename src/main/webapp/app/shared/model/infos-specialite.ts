export interface IInfosSpecialite {
  id?: number;
  codeStructure?: string;
  libelleStructure?: string;
}

export class InfosSpecialite implements IInfosSpecialite {
  constructor(public id?: number, public codeStructure?: string, public libelleStructure?: string) {}
}
