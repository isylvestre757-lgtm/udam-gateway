import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { INatureOperation, NatureOperation } from '../nature-operation.model';

import { NatureOperationService } from './nature-operation.service';

describe('Service Tests', () => {
  describe('NatureOperation Service', () => {
    let service: NatureOperationService;
    let httpMock: HttpTestingController;
    let elemDefault: INatureOperation;
    let expectedResult: INatureOperation | INatureOperation[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(NatureOperationService);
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

      it('should create a NatureOperation', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new NatureOperation()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a NatureOperation', () => {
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

      it('should partial update a NatureOperation', () => {
        const patchObject = Object.assign({}, new NatureOperation());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of NatureOperation', () => {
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

      it('should delete a NatureOperation', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addNatureOperationToCollectionIfMissing', () => {
        it('should add a NatureOperation to an empty array', () => {
          const natureOperation: INatureOperation = { id: 123 };
          expectedResult = service.addNatureOperationToCollectionIfMissing([], natureOperation);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(natureOperation);
        });

        it('should not add a NatureOperation to an array that contains it', () => {
          const natureOperation: INatureOperation = { id: 123 };
          const natureOperationCollection: INatureOperation[] = [
            {
              ...natureOperation,
            },
            { id: 456 },
          ];
          expectedResult = service.addNatureOperationToCollectionIfMissing(natureOperationCollection, natureOperation);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a NatureOperation to an array that doesn't contain it", () => {
          const natureOperation: INatureOperation = { id: 123 };
          const natureOperationCollection: INatureOperation[] = [{ id: 456 }];
          expectedResult = service.addNatureOperationToCollectionIfMissing(natureOperationCollection, natureOperation);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(natureOperation);
        });

        it('should add only unique NatureOperation to an array', () => {
          const natureOperationArray: INatureOperation[] = [{ id: 123 }, { id: 456 }, { id: 8195 }];
          const natureOperationCollection: INatureOperation[] = [{ id: 123 }];
          expectedResult = service.addNatureOperationToCollectionIfMissing(natureOperationCollection, ...natureOperationArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const natureOperation: INatureOperation = { id: 123 };
          const natureOperation2: INatureOperation = { id: 456 };
          expectedResult = service.addNatureOperationToCollectionIfMissing([], natureOperation, natureOperation2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(natureOperation);
          expect(expectedResult).toContain(natureOperation2);
        });

        it('should accept null and undefined values', () => {
          const natureOperation: INatureOperation = { id: 123 };
          expectedResult = service.addNatureOperationToCollectionIfMissing([], null, natureOperation, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(natureOperation);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
