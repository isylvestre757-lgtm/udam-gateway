export interface ITypePiece {
  id?: number;
  code?: string | null;
  libelle?: string | null;
}

export class TypePiece implements ITypePiece {
  constructor(public id?: number, public code?: string | null, public libelle?: string | null) {}
}

export function getTypePieceIdentifier(typePiece: ITypePiece): number | undefined {
  return typePiece.id;
}
