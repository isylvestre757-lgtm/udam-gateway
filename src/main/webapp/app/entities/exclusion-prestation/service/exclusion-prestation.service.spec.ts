import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IExclusionPrestation, ExclusionPrestation } from '../exclusion-prestation.model';

import { ExclusionPrestationService } from './exclusion-prestation.service';

describe('Service Tests', () => {
  describe('ExclusionPrestation Service', () => {
    let service: ExclusionPrestationService;
    let httpMock: HttpTestingController;
    let elemDefault: IExclusionPrestation;
    let expectedResult: IExclusionPrestation | IExclusionPrestation[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(ExclusionPrestationService);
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

      it('should create a ExclusionPrestation', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new ExclusionPrestation()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a ExclusionPrestation', () => {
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

      it('should partial update a ExclusionPrestation', () => {
        const patchObject = Object.assign({}, new ExclusionPrestation());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of ExclusionPrestation', () => {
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

      it('should delete a ExclusionPrestation', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addExclusionPrestationToCollectionIfMissing', () => {
        it('should add a ExclusionPrestation to an empty array', () => {
          const exclusionPrestation: IExclusionPrestation = { id: 123 };
          expectedResult = service.addExclusionPrestationToCollectionIfMissing([], exclusionPrestation);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(exclusionPrestation);
        });

        it('should not add a ExclusionPrestation to an array that contains it', () => {
          const exclusionPrestation: IExclusionPrestation = { id: 123 };
          const exclusionPrestationCollection: IExclusionPrestation[] = [
            {
              ...exclusionPrestation,
            },
            { id: 456 },
          ];
          expectedResult = service.addExclusionPrestationToCollectionIfMissing(exclusionPrestationCollection, exclusionPrestation);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a ExclusionPrestation to an array that doesn't contain it", () => {
          const exclusionPrestation: IExclusionPrestation = { id: 123 };
          const exclusionPrestationCollection: IExclusionPrestation[] = [{ id: 456 }];
          expectedResult = service.addExclusionPrestationToCollectionIfMissing(exclusionPrestationCollection, exclusionPrestation);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(exclusionPrestation);
        });

        it('should add only unique ExclusionPrestation to an array', () => {
          const exclusionPrestationArray: IExclusionPrestation[] = [{ id: 123 }, { id: 456 }, { id: 60210 }];
          const exclusionPrestationCollection: IExclusionPrestation[] = [{ id: 123 }];
          expectedResult = service.addExclusionPrestationToCollectionIfMissing(exclusionPrestationCollection, ...exclusionPrestationArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const exclusionPrestation: IExclusionPrestation = { id: 123 };
          const exclusionPrestation2: IExclusionPrestation = { id: 456 };
          expectedResult = service.addExclusionPrestationToCollectionIfMissing([], exclusionPrestation, exclusionPrestation2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(exclusionPrestation);
          expect(expectedResult).toContain(exclusionPrestation2);
        });

        it('should accept null and undefined values', () => {
          const exclusionPrestation: IExclusionPrestation = { id: 123 };
          expectedResult = service.addExclusionPrestationToCollectionIfMissing([], null, exclusionPrestation, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(exclusionPrestation);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
