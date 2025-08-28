import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IServiceOffertConvention, ServiceOffertConvention } from '../service-offert-convention.model';

import { ServiceOffertConventionService } from './service-offert-convention.service';

describe('Service Tests', () => {
  describe('ServiceOffertConvention Service', () => {
    let service: ServiceOffertConventionService;
    let httpMock: HttpTestingController;
    let elemDefault: IServiceOffertConvention;
    let expectedResult: IServiceOffertConvention | IServiceOffertConvention[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(ServiceOffertConventionService);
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

      it('should create a ServiceOffertConvention', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new ServiceOffertConvention()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a ServiceOffertConvention', () => {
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

      it('should partial update a ServiceOffertConvention', () => {
        const patchObject = Object.assign({}, new ServiceOffertConvention());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of ServiceOffertConvention', () => {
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

      it('should delete a ServiceOffertConvention', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addServiceOffertConventionToCollectionIfMissing', () => {
        it('should add a ServiceOffertConvention to an empty array', () => {
          const serviceOffertConvention: IServiceOffertConvention = { id: 123 };
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing([], serviceOffertConvention);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(serviceOffertConvention);
        });

        it('should not add a ServiceOffertConvention to an array that contains it', () => {
          const serviceOffertConvention: IServiceOffertConvention = { id: 123 };
          const serviceOffertConventionCollection: IServiceOffertConvention[] = [
            {
              ...serviceOffertConvention,
            },
            { id: 456 },
          ];
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing(
            serviceOffertConventionCollection,
            serviceOffertConvention
          );
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a ServiceOffertConvention to an array that doesn't contain it", () => {
          const serviceOffertConvention: IServiceOffertConvention = { id: 123 };
          const serviceOffertConventionCollection: IServiceOffertConvention[] = [{ id: 456 }];
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing(
            serviceOffertConventionCollection,
            serviceOffertConvention
          );
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(serviceOffertConvention);
        });

        it('should add only unique ServiceOffertConvention to an array', () => {
          const serviceOffertConventionArray: IServiceOffertConvention[] = [{ id: 123 }, { id: 456 }, { id: 25157 }];
          const serviceOffertConventionCollection: IServiceOffertConvention[] = [{ id: 123 }];
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing(
            serviceOffertConventionCollection,
            ...serviceOffertConventionArray
          );
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const serviceOffertConvention: IServiceOffertConvention = { id: 123 };
          const serviceOffertConvention2: IServiceOffertConvention = { id: 456 };
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing([], serviceOffertConvention, serviceOffertConvention2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(serviceOffertConvention);
          expect(expectedResult).toContain(serviceOffertConvention2);
        });

        it('should accept null and undefined values', () => {
          const serviceOffertConvention: IServiceOffertConvention = { id: 123 };
          expectedResult = service.addServiceOffertConventionToCollectionIfMissing([], null, serviceOffertConvention, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(serviceOffertConvention);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
