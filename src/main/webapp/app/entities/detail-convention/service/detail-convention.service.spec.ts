import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IDetailConvention, DetailConvention } from '../detail-convention.model';

import { DetailConventionService } from './detail-convention.service';

describe('Service Tests', () => {
  describe('DetailConvention Service', () => {
    let service: DetailConventionService;
    let httpMock: HttpTestingController;
    let elemDefault: IDetailConvention;
    let expectedResult: IDetailConvention | IDetailConvention[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(DetailConventionService);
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

      it('should create a DetailConvention', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new DetailConvention()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a DetailConvention', () => {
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

      it('should partial update a DetailConvention', () => {
        const patchObject = Object.assign({}, new DetailConvention());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of DetailConvention', () => {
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

      it('should delete a DetailConvention', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addDetailConventionToCollectionIfMissing', () => {
        it('should add a DetailConvention to an empty array', () => {
          const detailConvention: IDetailConvention = { id: 123 };
          expectedResult = service.addDetailConventionToCollectionIfMissing([], detailConvention);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(detailConvention);
        });

        it('should not add a DetailConvention to an array that contains it', () => {
          const detailConvention: IDetailConvention = { id: 123 };
          const detailConventionCollection: IDetailConvention[] = [
            {
              ...detailConvention,
            },
            { id: 456 },
          ];
          expectedResult = service.addDetailConventionToCollectionIfMissing(detailConventionCollection, detailConvention);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a DetailConvention to an array that doesn't contain it", () => {
          const detailConvention: IDetailConvention = { id: 123 };
          const detailConventionCollection: IDetailConvention[] = [{ id: 456 }];
          expectedResult = service.addDetailConventionToCollectionIfMissing(detailConventionCollection, detailConvention);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(detailConvention);
        });

        it('should add only unique DetailConvention to an array', () => {
          const detailConventionArray: IDetailConvention[] = [{ id: 123 }, { id: 456 }, { id: 68350 }];
          const detailConventionCollection: IDetailConvention[] = [{ id: 123 }];
          expectedResult = service.addDetailConventionToCollectionIfMissing(detailConventionCollection, ...detailConventionArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const detailConvention: IDetailConvention = { id: 123 };
          const detailConvention2: IDetailConvention = { id: 456 };
          expectedResult = service.addDetailConventionToCollectionIfMissing([], detailConvention, detailConvention2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(detailConvention);
          expect(expectedResult).toContain(detailConvention2);
        });

        it('should accept null and undefined values', () => {
          const detailConvention: IDetailConvention = { id: 123 };
          expectedResult = service.addDetailConventionToCollectionIfMissing([], null, detailConvention, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(detailConvention);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
