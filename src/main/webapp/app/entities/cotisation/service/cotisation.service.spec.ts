import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ICotisation, Cotisation } from '../cotisation.model';

import { CotisationService } from './cotisation.service';

describe('Service Tests', () => {
  describe('Cotisation Service', () => {
    let service: CotisationService;
    let httpMock: HttpTestingController;
    let elemDefault: ICotisation;
    let expectedResult: ICotisation | ICotisation[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(CotisationService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        nbrMembre: 0,
        montant: 0,
        totalAPayer: 0,
        dateDebut: currentDate,
        dateFin: currentDate,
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
            dateDebut: currentDate.format(DATE_TIME_FORMAT),
            dateFin: currentDate.format(DATE_TIME_FORMAT),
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

      it('should create a Cotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateDebut: currentDate.format(DATE_TIME_FORMAT),
            dateFin: currentDate.format(DATE_TIME_FORMAT),
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateDebut: currentDate,
            dateFin: currentDate,
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new Cotisation()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Cotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nbrMembre: 1,
            montant: 1,
            totalAPayer: 1,
            dateDebut: currentDate.format(DATE_TIME_FORMAT),
            dateFin: currentDate.format(DATE_TIME_FORMAT),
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
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should partial update a Cotisation', () => {
        const patchObject = Object.assign(
          {
            nbrMembre: 1,
            montant: 1,
            dateDebut: currentDate.format(DATE_TIME_FORMAT),
            dateFin: currentDate.format(DATE_TIME_FORMAT),
            structureId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new Cotisation()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should return a list of Cotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nbrMembre: 1,
            montant: 1,
            totalAPayer: 1,
            dateDebut: currentDate.format(DATE_TIME_FORMAT),
            dateFin: currentDate.format(DATE_TIME_FORMAT),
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
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should delete a Cotisation', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addCotisationToCollectionIfMissing', () => {
        it('should add a Cotisation to an empty array', () => {
          const cotisation: ICotisation = { id: 123 };
          expectedResult = service.addCotisationToCollectionIfMissing([], cotisation);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(cotisation);
        });

        it('should not add a Cotisation to an array that contains it', () => {
          const cotisation: ICotisation = { id: 123 };
          const cotisationCollection: ICotisation[] = [
            {
              ...cotisation,
            },
            { id: 456 },
          ];
          expectedResult = service.addCotisationToCollectionIfMissing(cotisationCollection, cotisation);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Cotisation to an array that doesn't contain it", () => {
          const cotisation: ICotisation = { id: 123 };
          const cotisationCollection: ICotisation[] = [{ id: 456 }];
          expectedResult = service.addCotisationToCollectionIfMissing(cotisationCollection, cotisation);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(cotisation);
        });

        it('should add only unique Cotisation to an array', () => {
          const cotisationArray: ICotisation[] = [{ id: 123 }, { id: 456 }, { id: 63996 }];
          const cotisationCollection: ICotisation[] = [{ id: 123 }];
          expectedResult = service.addCotisationToCollectionIfMissing(cotisationCollection, ...cotisationArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const cotisation: ICotisation = { id: 123 };
          const cotisation2: ICotisation = { id: 456 };
          expectedResult = service.addCotisationToCollectionIfMissing([], cotisation, cotisation2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(cotisation);
          expect(expectedResult).toContain(cotisation2);
        });

        it('should accept null and undefined values', () => {
          const cotisation: ICotisation = { id: 123 };
          expectedResult = service.addCotisationToCollectionIfMissing([], null, cotisation, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(cotisation);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
