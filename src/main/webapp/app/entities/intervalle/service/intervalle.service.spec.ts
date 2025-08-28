import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IIntervalle, Intervalle } from '../intervalle.model';

import { IntervalleService } from './intervalle.service';

describe('Service Tests', () => {
  describe('Intervalle Service', () => {
    let service: IntervalleService;
    let httpMock: HttpTestingController;
    let elemDefault: IIntervalle;
    let expectedResult: IIntervalle | IIntervalle[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(IntervalleService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        nbrMembreMin: 0,
        nbrMembreMax: 0,
        prixUnitraire: 0,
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

      it('should create a Intervalle', () => {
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

        service.create(new Intervalle()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Intervalle', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nbrMembreMin: 1,
            nbrMembreMax: 1,
            prixUnitraire: 1,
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

      it('should partial update a Intervalle', () => {
        const patchObject = Object.assign(
          {
            nbrMembreMin: 1,
            nbrMembreMax: 1,
            structureId: 1,
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new Intervalle()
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

      it('should return a list of Intervalle', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nbrMembreMin: 1,
            nbrMembreMax: 1,
            prixUnitraire: 1,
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

      it('should delete a Intervalle', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addIntervalleToCollectionIfMissing', () => {
        it('should add a Intervalle to an empty array', () => {
          const intervalle: IIntervalle = { id: 123 };
          expectedResult = service.addIntervalleToCollectionIfMissing([], intervalle);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(intervalle);
        });

        it('should not add a Intervalle to an array that contains it', () => {
          const intervalle: IIntervalle = { id: 123 };
          const intervalleCollection: IIntervalle[] = [
            {
              ...intervalle,
            },
            { id: 456 },
          ];
          expectedResult = service.addIntervalleToCollectionIfMissing(intervalleCollection, intervalle);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Intervalle to an array that doesn't contain it", () => {
          const intervalle: IIntervalle = { id: 123 };
          const intervalleCollection: IIntervalle[] = [{ id: 456 }];
          expectedResult = service.addIntervalleToCollectionIfMissing(intervalleCollection, intervalle);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(intervalle);
        });

        it('should add only unique Intervalle to an array', () => {
          const intervalleArray: IIntervalle[] = [{ id: 123 }, { id: 456 }, { id: 36385 }];
          const intervalleCollection: IIntervalle[] = [{ id: 123 }];
          expectedResult = service.addIntervalleToCollectionIfMissing(intervalleCollection, ...intervalleArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const intervalle: IIntervalle = { id: 123 };
          const intervalle2: IIntervalle = { id: 456 };
          expectedResult = service.addIntervalleToCollectionIfMissing([], intervalle, intervalle2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(intervalle);
          expect(expectedResult).toContain(intervalle2);
        });

        it('should accept null and undefined values', () => {
          const intervalle: IIntervalle = { id: 123 };
          expectedResult = service.addIntervalleToCollectionIfMissing([], null, intervalle, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(intervalle);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
