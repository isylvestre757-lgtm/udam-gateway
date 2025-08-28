export interface ITypeTraitement {
  id?: number;
}

export class TypeTraitement implements ITypeTraitement {
  constructor(public id?: number) {}
}

export function getTypeTraitementIdentifier(typeTraitement: ITypeTraitement): number | undefined {
  return typeTraitement.id;
}
