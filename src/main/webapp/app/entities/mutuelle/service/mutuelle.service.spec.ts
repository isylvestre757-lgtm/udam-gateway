import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IMutuelle, Mutuelle } from '../mutuelle.model';

import { MutuelleService } from './mutuelle.service';

describe('Service Tests', () => {
  describe('Mutuelle Service', () => {
    let service: MutuelleService;
    let httpMock: HttpTestingController;
    let elemDefault: IMutuelle;
    let expectedResult: IMutuelle | IMutuelle[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(MutuelleService);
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

      it('should create a Mutuelle', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new Mutuelle()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Mutuelle', () => {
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

      it('should partial update a Mutuelle', () => {
        const patchObject = Object.assign({}, new Mutuelle());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Mutuelle', () => {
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

      it('should delete a Mutuelle', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addMutuelleToCollectionIfMissing', () => {
        it('should add a Mutuelle to an empty array', () => {
          const mutuelle: IMutuelle = { id: 123 };
          expectedResult = service.addMutuelleToCollectionIfMissing([], mutuelle);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(mutuelle);
        });

        it('should not add a Mutuelle to an array that contains it', () => {
          const mutuelle: IMutuelle = { id: 123 };
          const mutuelleCollection: IMutuelle[] = [
            {
              ...mutuelle,
            },
            { id: 456 },
          ];
          expectedResult = service.addMutuelleToCollectionIfMissing(mutuelleCollection, mutuelle);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Mutuelle to an array that doesn't contain it", () => {
          const mutuelle: IMutuelle = { id: 123 };
          const mutuelleCollection: IMutuelle[] = [{ id: 456 }];
          expectedResult = service.addMutuelleToCollectionIfMissing(mutuelleCollection, mutuelle);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(mutuelle);
        });

        it('should add only unique Mutuelle to an array', () => {
          const mutuelleArray: IMutuelle[] = [{ id: 123 }, { id: 456 }, { id: 70081 }];
          const mutuelleCollection: IMutuelle[] = [{ id: 123 }];
          expectedResult = service.addMutuelleToCollectionIfMissing(mutuelleCollection, ...mutuelleArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const mutuelle: IMutuelle = { id: 123 };
          const mutuelle2: IMutuelle = { id: 456 };
          expectedResult = service.addMutuelleToCollectionIfMissing([], mutuelle, mutuelle2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(mutuelle);
          expect(expectedResult).toContain(mutuelle2);
        });

        it('should accept null and undefined values', () => {
          const mutuelle: IMutuelle = { id: 123 };
          expectedResult = service.addMutuelleToCollectionIfMissing([], null, mutuelle, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(mutuelle);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
