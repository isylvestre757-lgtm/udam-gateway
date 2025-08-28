import { IStructure } from 'app/shared/model/structure.model';

export interface IUserInfos {
  id?: number;
  login?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  idStructure?: number;
  codeStructure?: string;
  libelleStructure?: string;
  libelleDepartement?: string;
  libelleRegion?: string;
  idDepartement?: number;
  idRegion?: number;
  codeRole?: string;
  idRoleMetier?: number;
  codeRoleMetier?: string;
  libelleRoleMetier?: string;
  personneId?: number;
  application?: string;
  affectationId?: number;
  idTypeStructure?: number;
  codeTypeStructure?: string;
  libelleTypeStructure?: string;
  uriLogo?: string;
  activated?: boolean;
  idCategorieStructure?: number;
}

export class UserInfos implements IUserInfos {
  constructor(
    public id?: number,
    public login?: string,
    public firstName?: string,
    public lastName?: string,
    public email?: string,
    public idStructure?: number,
    public codeStructure?: string,
    public libelleStructure?: string,
    public libelleDepartement?: string,
    public libelleRegion?: string,
    public idDepartement?: number,
    public idRegion?: number,
    public codeRole?: string,
    public idRoleMetier?: number,
    public codeRoleMetier?: string,
    public libelleRoleMetier?: string,
    public personneId?: number,
    public application?: string,
    public affectationId?: number,
    public idTypeStructure?: number,
    public codeTypeStructure?: string,
    public libelleTypeStructure?: string,
    public uriLogo?: string,
    public activated?: boolean,
    public idCategorieStructure?: number
  ) {}
}
