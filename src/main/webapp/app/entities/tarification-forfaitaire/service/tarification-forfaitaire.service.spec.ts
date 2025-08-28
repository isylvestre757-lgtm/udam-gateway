import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITarificationForfaitaire, TarificationForfaitaire } from '../tarification-forfaitaire.model';

import { TarificationForfaitaireService } from './tarification-forfaitaire.service';

describe('Service Tests', () => {
  describe('TarificationForfaitaire Service', () => {
    let service: TarificationForfaitaireService;
    let httpMock: HttpTestingController;
    let elemDefault: ITarificationForfaitaire;
    let expectedResult: ITarificationForfaitaire | ITarificationForfaitaire[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TarificationForfaitaireService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        structureId: 0,
        userInsertId: 0,
        userUpdateId: 0,
        dateInsert: currentDate,
        dateUpdate: currentDate,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a TarificationForfaitaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new TarificationForfaitaire()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TarificationForfaitaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a TarificationForfaitaire', () => {
        const patchObject = Object.assign(
          {
            userInsertId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new TarificationForfaitaire()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of TarificationForfaitaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a TarificationForfaitaire', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTarificationForfaitaireToCollectionIfMissing', () => {
        it('should add a TarificationForfaitaire to an empty array', () => {
          const tarificationForfaitaire: ITarificationForfaitaire = { id: 123 };
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing([], tarificationForfaitaire);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(tarificationForfaitaire);
        });

        it('should not add a TarificationForfaitaire to an array that contains it', () => {
          const tarificationForfaitaire: ITarificationForfaitaire = { id: 123 };
          const tarificationForfaitaireCollection: ITarificationForfaitaire[] = [
            {
              ...tarificationForfaitaire,
            },
            { id: 456 },
          ];
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing(
            tarificationForfaitaireCollection,
            tarificationForfaitaire
          );
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TarificationForfaitaire to an array that doesn't contain it", () => {
          const tarificationForfaitaire: ITarificationForfaitaire = { id: 123 };
          const tarificationForfaitaireCollection: ITarificationForfaitaire[] = [{ id: 456 }];
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing(
            tarificationForfaitaireCollection,
            tarificationForfaitaire
          );
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(tarificationForfaitaire);
        });

        it('should add only unique TarificationForfaitaire to an array', () => {
          const tarificationForfaitaireArray: ITarificationForfaitaire[] = [{ id: 123 }, { id: 456 }, { id: 92413 }];
          const tarificationForfaitaireCollection: ITarificationForfaitaire[] = [{ id: 123 }];
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing(
            tarificationForfaitaireCollection,
            ...tarificationForfaitaireArray
          );
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const tarificationForfaitaire: ITarificationForfaitaire = { id: 123 };
          const tarificationForfaitaire2: ITarificationForfaitaire = { id: 456 };
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing([], tarificationForfaitaire, tarificationForfaitaire2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(tarificationForfaitaire);
          expect(expectedResult).toContain(tarificationForfaitaire2);
        });

        it('should accept null and undefined values', () => {
          const tarificationForfaitaire: ITarificationForfaitaire = { id: 123 };
          expectedResult = service.addTarificationForfaitaireToCollectionIfMissing([], null, tarificationForfaitaire, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(tarificationForfaitaire);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
