import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IDetailVisite, DetailVisite } from '../detail-visite.model';

import { DetailVisiteService } from './detail-visite.service';

describe('Service Tests', () => {
  describe('DetailVisite Service', () => {
    let service: DetailVisiteService;
    let httpMock: HttpTestingController;
    let elemDefault: IDetailVisite;
    let expectedResult: IDetailVisite | IDetailVisite[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(DetailVisiteService);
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

      it('should create a DetailVisite', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new DetailVisite()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a DetailVisite', () => {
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

      it('should partial update a DetailVisite', () => {
        const patchObject = Object.assign({}, new DetailVisite());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of DetailVisite', () => {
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

      it('should delete a DetailVisite', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addDetailVisiteToCollectionIfMissing', () => {
        it('should add a DetailVisite to an empty array', () => {
          const detailVisite: IDetailVisite = { id: 123 };
          expectedResult = service.addDetailVisiteToCollectionIfMissing([], detailVisite);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(detailVisite);
        });

        it('should not add a DetailVisite to an array that contains it', () => {
          const detailVisite: IDetailVisite = { id: 123 };
          const detailVisiteCollection: IDetailVisite[] = [
            {
              ...detailVisite,
            },
            { id: 456 },
          ];
          expectedResult = service.addDetailVisiteToCollectionIfMissing(detailVisiteCollection, detailVisite);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a DetailVisite to an array that doesn't contain it", () => {
          const detailVisite: IDetailVisite = { id: 123 };
          const detailVisiteCollection: IDetailVisite[] = [{ id: 456 }];
          expectedResult = service.addDetailVisiteToCollectionIfMissing(detailVisiteCollection, detailVisite);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(detailVisite);
        });

        it('should add only unique DetailVisite to an array', () => {
          const detailVisiteArray: IDetailVisite[] = [{ id: 123 }, { id: 456 }, { id: 23065 }];
          const detailVisiteCollection: IDetailVisite[] = [{ id: 123 }];
          expectedResult = service.addDetailVisiteToCollectionIfMissing(detailVisiteCollection, ...detailVisiteArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const detailVisite: IDetailVisite = { id: 123 };
          const detailVisite2: IDetailVisite = { id: 456 };
          expectedResult = service.addDetailVisiteToCollectionIfMissing([], detailVisite, detailVisite2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(detailVisite);
          expect(expectedResult).toContain(detailVisite2);
        });

        it('should accept null and undefined values', () => {
          const detailVisite: IDetailVisite = { id: 123 };
          expectedResult = service.addDetailVisiteToCollectionIfMissing([], null, detailVisite, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(detailVisite);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
