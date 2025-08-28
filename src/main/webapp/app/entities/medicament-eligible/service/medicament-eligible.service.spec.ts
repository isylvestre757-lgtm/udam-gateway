import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IMedicamentEligible, MedicamentEligible } from '../medicament-eligible.model';

import { MedicamentEligibleService } from './medicament-eligible.service';

describe('Service Tests', () => {
  describe('MedicamentEligible Service', () => {
    let service: MedicamentEligibleService;
    let httpMock: HttpTestingController;
    let elemDefault: IMedicamentEligible;
    let expectedResult: IMedicamentEligible | IMedicamentEligible[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(MedicamentEligibleService);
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

      it('should create a MedicamentEligible', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new MedicamentEligible()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a MedicamentEligible', () => {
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

      it('should partial update a MedicamentEligible', () => {
        const patchObject = Object.assign({}, new MedicamentEligible());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of MedicamentEligible', () => {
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

      it('should delete a MedicamentEligible', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addMedicamentEligibleToCollectionIfMissing', () => {
        it('should add a MedicamentEligible to an empty array', () => {
          const medicamentEligible: IMedicamentEligible = { id: 123 };
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing([], medicamentEligible);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(medicamentEligible);
        });

        it('should not add a MedicamentEligible to an array that contains it', () => {
          const medicamentEligible: IMedicamentEligible = { id: 123 };
          const medicamentEligibleCollection: IMedicamentEligible[] = [
            {
              ...medicamentEligible,
            },
            { id: 456 },
          ];
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing(medicamentEligibleCollection, medicamentEligible);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a MedicamentEligible to an array that doesn't contain it", () => {
          const medicamentEligible: IMedicamentEligible = { id: 123 };
          const medicamentEligibleCollection: IMedicamentEligible[] = [{ id: 456 }];
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing(medicamentEligibleCollection, medicamentEligible);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(medicamentEligible);
        });

        it('should add only unique MedicamentEligible to an array', () => {
          const medicamentEligibleArray: IMedicamentEligible[] = [{ id: 123 }, { id: 456 }, { id: 27207 }];
          const medicamentEligibleCollection: IMedicamentEligible[] = [{ id: 123 }];
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing(medicamentEligibleCollection, ...medicamentEligibleArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const medicamentEligible: IMedicamentEligible = { id: 123 };
          const medicamentEligible2: IMedicamentEligible = { id: 456 };
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing([], medicamentEligible, medicamentEligible2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(medicamentEligible);
          expect(expectedResult).toContain(medicamentEligible2);
        });

        it('should accept null and undefined values', () => {
          const medicamentEligible: IMedicamentEligible = { id: 123 };
          expectedResult = service.addMedicamentEligibleToCollectionIfMissing([], null, medicamentEligible, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(medicamentEligible);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
