import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ITypeTraitement, TypeTraitement } from '../type-traitement.model';

import { TypeTraitementService } from './type-traitement.service';

describe('Service Tests', () => {
  describe('TypeTraitement Service', () => {
    let service: TypeTraitementService;
    let httpMock: HttpTestingController;
    let elemDefault: ITypeTraitement;
    let expectedResult: ITypeTraitement | ITypeTraitement[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TypeTraitementService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign({}, elemDefault);

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a TypeTraitement', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new TypeTraitement()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TypeTraitement', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a TypeTraitement', () => {
        const patchObject = Object.assign({}, new TypeTraitement());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of TypeTraitement', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a TypeTraitement', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTypeTraitementToCollectionIfMissing', () => {
        it('should add a TypeTraitement to an empty array', () => {
          const typeTraitement: ITypeTraitement = { id: 123 };
          expectedResult = service.addTypeTraitementToCollectionIfMissing([], typeTraitement);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeTraitement);
        });

        it('should not add a TypeTraitement to an array that contains it', () => {
          const typeTraitement: ITypeTraitement = { id: 123 };
          const typeTraitementCollection: ITypeTraitement[] = [
            {
              ...typeTraitement,
            },
            { id: 456 },
          ];
          expectedResult = service.addTypeTraitementToCollectionIfMissing(typeTraitementCollection, typeTraitement);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TypeTraitement to an array that doesn't contain it", () => {
          const typeTraitement: ITypeTraitement = { id: 123 };
          const typeTraitementCollection: ITypeTraitement[] = [{ id: 456 }];
          expectedResult = service.addTypeTraitementToCollectionIfMissing(typeTraitementCollection, typeTraitement);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeTraitement);
        });

        it('should add only unique TypeTraitement to an array', () => {
          const typeTraitementArray: ITypeTraitement[] = [{ id: 123 }, { id: 456 }, { id: 22313 }];
          const typeTraitementCollection: ITypeTraitement[] = [{ id: 123 }];
          expectedResult = service.addTypeTraitementToCollectionIfMissing(typeTraitementCollection, ...typeTraitementArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const typeTraitement: ITypeTraitement = { id: 123 };
          const typeTraitement2: ITypeTraitement = { id: 456 };
          expectedResult = service.addTypeTraitementToCollectionIfMissing([], typeTraitement, typeTraitement2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeTraitement);
          expect(expectedResult).toContain(typeTraitement2);
        });

        it('should accept null and undefined values', () => {
          const typeTraitement: ITypeTraitement = { id: 123 };
          expectedResult = service.addTypeTraitementToCollectionIfMissing([], null, typeTraitement, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeTraitement);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
