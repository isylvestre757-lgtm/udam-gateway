import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITransfert, Transfert } from '../transfert.model';

import { TransfertService } from './transfert.service';

describe('Service Tests', () => {
  describe('Transfert Service', () => {
    let service: TransfertService;
    let httpMock: HttpTestingController;
    let elemDefault: ITransfert;
    let expectedResult: ITransfert | ITransfert[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TransfertService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        motif: 'AAAAAAA',
        statut: 'AAAAAAA',
        dateTransfert: currentDate,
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
            dateTransfert: currentDate.format(DATE_TIME_FORMAT),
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

      it('should create a Transfert', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateTransfert: currentDate.format(DATE_TIME_FORMAT),
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateTransfert: currentDate,
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new Transfert()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Transfert', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            motif: 'BBBBBB',
            statut: 'BBBBBB',
            dateTransfert: currentDate.format(DATE_TIME_FORMAT),
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateTransfert: currentDate,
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

      it('should partial update a Transfert', () => {
        const patchObject = Object.assign(
          {
            motif: 'BBBBBB',
            dateTransfert: currentDate.format(DATE_TIME_FORMAT),
            userInsertId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
          },
          new Transfert()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateTransfert: currentDate,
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

      it('should return a list of Transfert', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            motif: 'BBBBBB',
            statut: 'BBBBBB',
            dateTransfert: currentDate.format(DATE_TIME_FORMAT),
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateTransfert: currentDate,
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

      it('should delete a Transfert', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTransfertToCollectionIfMissing', () => {
        it('should add a Transfert to an empty array', () => {
          const transfert: ITransfert = { id: 123 };
          expectedResult = service.addTransfertToCollectionIfMissing([], transfert);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(transfert);
        });

        it('should not add a Transfert to an array that contains it', () => {
          const transfert: ITransfert = { id: 123 };
          const transfertCollection: ITransfert[] = [
            {
              ...transfert,
            },
            { id: 456 },
          ];
          expectedResult = service.addTransfertToCollectionIfMissing(transfertCollection, transfert);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Transfert to an array that doesn't contain it", () => {
          const transfert: ITransfert = { id: 123 };
          const transfertCollection: ITransfert[] = [{ id: 456 }];
          expectedResult = service.addTransfertToCollectionIfMissing(transfertCollection, transfert);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(transfert);
        });

        it('should add only unique Transfert to an array', () => {
          const transfertArray: ITransfert[] = [{ id: 123 }, { id: 456 }, { id: 53833 }];
          const transfertCollection: ITransfert[] = [{ id: 123 }];
          expectedResult = service.addTransfertToCollectionIfMissing(transfertCollection, ...transfertArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const transfert: ITransfert = { id: 123 };
          const transfert2: ITransfert = { id: 456 };
          expectedResult = service.addTransfertToCollectionIfMissing([], transfert, transfert2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(transfert);
          expect(expectedResult).toContain(transfert2);
        });

        it('should accept null and undefined values', () => {
          const transfert: ITransfert = { id: 123 };
          expectedResult = service.addTransfertToCollectionIfMissing([], null, transfert, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(transfert);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
