export class UserDTO {
  id?: number;
  login?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  imageUrl?: string;
  activated?: boolean;
  langKey?: string;
  createdBy?: string;
  createdDate?: Date;
  lastModifiedBy?: string;
  lastModifiedDate?: Date;
  authorities?: [];
  password?: string;
  codeStructure?: string;
  codeRole?: string;
  codeRoleMetier?: string;
  personneId?: number;
  structureId?: number;
  categorieId?: number;
}
