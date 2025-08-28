import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ITraitementFactG, TraitementFactG } from '../traitement-fact-g.model';

import { TraitementFactGService } from './traitement-fact-g.service';

describe('Service Tests', () => {
  describe('TraitementFactG Service', () => {
    let service: TraitementFactGService;
    let httpMock: HttpTestingController;
    let elemDefault: ITraitementFactG;
    let expectedResult: ITraitementFactG | ITraitementFactG[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TraitementFactGService);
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

      it('should create a TraitementFactG', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new TraitementFactG()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TraitementFactG', () => {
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

      it('should partial update a TraitementFactG', () => {
        const patchObject = Object.assign({}, new TraitementFactG());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of TraitementFactG', () => {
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

      it('should delete a TraitementFactG', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTraitementFactGToCollectionIfMissing', () => {
        it('should add a TraitementFactG to an empty array', () => {
          const traitementFactG: ITraitementFactG = { id: 123 };
          expectedResult = service.addTraitementFactGToCollectionIfMissing([], traitementFactG);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(traitementFactG);
        });

        it('should not add a TraitementFactG to an array that contains it', () => {
          const traitementFactG: ITraitementFactG = { id: 123 };
          const traitementFactGCollection: ITraitementFactG[] = [
            {
              ...traitementFactG,
            },
            { id: 456 },
          ];
          expectedResult = service.addTraitementFactGToCollectionIfMissing(traitementFactGCollection, traitementFactG);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TraitementFactG to an array that doesn't contain it", () => {
          const traitementFactG: ITraitementFactG = { id: 123 };
          const traitementFactGCollection: ITraitementFactG[] = [{ id: 456 }];
          expectedResult = service.addTraitementFactGToCollectionIfMissing(traitementFactGCollection, traitementFactG);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(traitementFactG);
        });

        it('should add only unique TraitementFactG to an array', () => {
          const traitementFactGArray: ITraitementFactG[] = [{ id: 123 }, { id: 456 }, { id: 16728 }];
          const traitementFactGCollection: ITraitementFactG[] = [{ id: 123 }];
          expectedResult = service.addTraitementFactGToCollectionIfMissing(traitementFactGCollection, ...traitementFactGArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const traitementFactG: ITraitementFactG = { id: 123 };
          const traitementFactG2: ITraitementFactG = { id: 456 };
          expectedResult = service.addTraitementFactGToCollectionIfMissing([], traitementFactG, traitementFactG2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(traitementFactG);
          expect(expectedResult).toContain(traitementFactG2);
        });

        it('should accept null and undefined values', () => {
          const traitementFactG: ITraitementFactG = { id: 123 };
          expectedResult = service.addTraitementFactGToCollectionIfMissing([], null, traitementFactG, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(traitementFactG);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
