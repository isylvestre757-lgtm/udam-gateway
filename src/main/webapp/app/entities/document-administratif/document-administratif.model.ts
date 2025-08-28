import * as dayjs from 'dayjs';

export interface IDocumentAdministratif {
  id?: number;
  dateCreation?: dayjs.Dayjs | null;
  proprietaireId?: number;
  nomDocument?: string;
  typeEntite?: string | null;
  typeDocument?: string | null;
  fichierContentType?: string | null;
  fichier?: string | null;
}

export class DocumentAdministratif implements IDocumentAdministratif {
  constructor(
    public id?: number,
    public dateCreation?: dayjs.Dayjs | null,
    public proprietaireId?: number,
    public nomDocument?: string,
    public typeEntite?: string | null,
    public typeDocument?: string | null,
    public fichierContentType?: string | null,
    public fichier?: string | null
  ) {}
}

export function getDocumentAdministratifIdentifier(documentAdministratif: IDocumentAdministratif): number | undefined {
  return documentAdministratif.id;
}
