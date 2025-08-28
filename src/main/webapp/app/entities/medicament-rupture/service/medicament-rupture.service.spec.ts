import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IMedicamentRupture, MedicamentRupture } from '../medicament-rupture.model';

import { MedicamentRuptureService } from './medicament-rupture.service';

describe('Service Tests', () => {
  describe('MedicamentRupture Service', () => {
    let service: MedicamentRuptureService;
    let httpMock: HttpTestingController;
    let elemDefault: IMedicamentRupture;
    let expectedResult: IMedicamentRupture | IMedicamentRupture[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(MedicamentRuptureService);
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

      it('should create a MedicamentRupture', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new MedicamentRupture()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a MedicamentRupture', () => {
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

      it('should partial update a MedicamentRupture', () => {
        const patchObject = Object.assign({}, new MedicamentRupture());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of MedicamentRupture', () => {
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

      it('should delete a MedicamentRupture', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addMedicamentRuptureToCollectionIfMissing', () => {
        it('should add a MedicamentRupture to an empty array', () => {
          const medicamentRupture: IMedicamentRupture = { id: 123 };
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing([], medicamentRupture);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(medicamentRupture);
        });

        it('should not add a MedicamentRupture to an array that contains it', () => {
          const medicamentRupture: IMedicamentRupture = { id: 123 };
          const medicamentRuptureCollection: IMedicamentRupture[] = [
            {
              ...medicamentRupture,
            },
            { id: 456 },
          ];
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing(medicamentRuptureCollection, medicamentRupture);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a MedicamentRupture to an array that doesn't contain it", () => {
          const medicamentRupture: IMedicamentRupture = { id: 123 };
          const medicamentRuptureCollection: IMedicamentRupture[] = [{ id: 456 }];
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing(medicamentRuptureCollection, medicamentRupture);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(medicamentRupture);
        });

        it('should add only unique MedicamentRupture to an array', () => {
          const medicamentRuptureArray: IMedicamentRupture[] = [{ id: 123 }, { id: 456 }, { id: 38885 }];
          const medicamentRuptureCollection: IMedicamentRupture[] = [{ id: 123 }];
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing(medicamentRuptureCollection, ...medicamentRuptureArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const medicamentRupture: IMedicamentRupture = { id: 123 };
          const medicamentRupture2: IMedicamentRupture = { id: 456 };
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing([], medicamentRupture, medicamentRupture2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(medicamentRupture);
          expect(expectedResult).toContain(medicamentRupture2);
        });

        it('should accept null and undefined values', () => {
          const medicamentRupture: IMedicamentRupture = { id: 123 };
          expectedResult = service.addMedicamentRuptureToCollectionIfMissing([], null, medicamentRupture, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(medicamentRupture);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
