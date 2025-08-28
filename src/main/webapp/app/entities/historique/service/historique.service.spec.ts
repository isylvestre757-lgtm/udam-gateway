import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_FORMAT, DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IHistorique, Historique } from '../historique.model';

import { HistoriqueService } from './historique.service';

describe('Service Tests', () => {
  describe('Historique Service', () => {
    let service: HistoriqueService;
    let httpMock: HttpTestingController;
    let elemDefault: IHistorique;
    let expectedResult: IHistorique | IHistorique[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(HistoriqueService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        beneficiaire: 'AAAAAAA',
        beneficiaireId: 0,
        dateAjout: currentDate,
        structureId: 0,
        groupeAdhesion: 'AAAAAAA',
        dateDebutC: currentDate,
        dateFinC: currentDate,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateAjout: currentDate.format(DATE_TIME_FORMAT),
            dateDebutC: currentDate.format(DATE_FORMAT),
            dateFinC: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a Historique', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateAjout: currentDate.format(DATE_TIME_FORMAT),
            dateDebutC: currentDate.format(DATE_FORMAT),
            dateFinC: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateAjout: currentDate,
            dateDebutC: currentDate,
            dateFinC: currentDate,
          },
          returnedFromService
        );

        service.create(new Historique()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Historique', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            beneficiaire: 'BBBBBB',
            beneficiaireId: 1,
            dateAjout: currentDate.format(DATE_TIME_FORMAT),
            structureId: 1,
            groupeAdhesion: 'BBBBBB',
            dateDebutC: currentDate.format(DATE_FORMAT),
            dateFinC: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateAjout: currentDate,
            dateDebutC: currentDate,
            dateFinC: currentDate,
          },
          returnedFromService
        );

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a Historique', () => {
        const patchObject = Object.assign(
          {
            dateAjout: currentDate.format(DATE_TIME_FORMAT),
            dateDebutC: currentDate.format(DATE_FORMAT),
            dateFinC: currentDate.format(DATE_FORMAT),
          },
          new Historique()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateAjout: currentDate,
            dateDebutC: currentDate,
            dateFinC: currentDate,
          },
          returnedFromService
        );

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Historique', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            beneficiaire: 'BBBBBB',
            beneficiaireId: 1,
            dateAjout: currentDate.format(DATE_TIME_FORMAT),
            structureId: 1,
            groupeAdhesion: 'BBBBBB',
            dateDebutC: currentDate.format(DATE_FORMAT),
            dateFinC: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateAjout: currentDate,
            dateDebutC: currentDate,
            dateFinC: currentDate,
          },
          returnedFromService
        );

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a Historique', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addHistoriqueToCollectionIfMissing', () => {
        it('should add a Historique to an empty array', () => {
          const historique: IHistorique = { id: 123 };
          expectedResult = service.addHistoriqueToCollectionIfMissing([], historique);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(historique);
        });

        it('should not add a Historique to an array that contains it', () => {
          const historique: IHistorique = { id: 123 };
          const historiqueCollection: IHistorique[] = [
            {
              ...historique,
            },
            { id: 456 },
          ];
          expectedResult = service.addHistoriqueToCollectionIfMissing(historiqueCollection, historique);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Historique to an array that doesn't contain it", () => {
          const historique: IHistorique = { id: 123 };
          const historiqueCollection: IHistorique[] = [{ id: 456 }];
          expectedResult = service.addHistoriqueToCollectionIfMissing(historiqueCollection, historique);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(historique);
        });

        it('should add only unique Historique to an array', () => {
          const historiqueArray: IHistorique[] = [{ id: 123 }, { id: 456 }, { id: 74297 }];
          const historiqueCollection: IHistorique[] = [{ id: 123 }];
          expectedResult = service.addHistoriqueToCollectionIfMissing(historiqueCollection, ...historiqueArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const historique: IHistorique = { id: 123 };
          const historique2: IHistorique = { id: 456 };
          expectedResult = service.addHistoriqueToCollectionIfMissing([], historique, historique2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(historique);
          expect(expectedResult).toContain(historique2);
        });

        it('should accept null and undefined values', () => {
          const historique: IHistorique = { id: 123 };
          expectedResult = service.addHistoriqueToCollectionIfMissing([], null, historique, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(historique);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
