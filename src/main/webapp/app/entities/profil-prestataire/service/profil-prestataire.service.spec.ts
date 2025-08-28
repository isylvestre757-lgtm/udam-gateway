import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IProfilPrestataire, ProfilPrestataire } from '../profil-prestataire.model';

import { ProfilPrestataireService } from './profil-prestataire.service';

describe('Service Tests', () => {
  describe('ProfilPrestataire Service', () => {
    let service: ProfilPrestataireService;
    let httpMock: HttpTestingController;
    let elemDefault: IProfilPrestataire;
    let expectedResult: IProfilPrestataire | IProfilPrestataire[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(ProfilPrestataireService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        libelle: 'AAAAAAA',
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

      it('should create a ProfilPrestataire', () => {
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

        service.create(new ProfilPrestataire()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a ProfilPrestataire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            libelle: 'BBBBBB',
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

      it('should partial update a ProfilPrestataire', () => {
        const patchObject = Object.assign(
          {
            structureId: 1,
            userInsertId: 1,
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new ProfilPrestataire()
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

      it('should return a list of ProfilPrestataire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            libelle: 'BBBBBB',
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

      it('should delete a ProfilPrestataire', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addProfilPrestataireToCollectionIfMissing', () => {
        it('should add a ProfilPrestataire to an empty array', () => {
          const profilPrestataire: IProfilPrestataire = { id: 123 };
          expectedResult = service.addProfilPrestataireToCollectionIfMissing([], profilPrestataire);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(profilPrestataire);
        });

        it('should not add a ProfilPrestataire to an array that contains it', () => {
          const profilPrestataire: IProfilPrestataire = { id: 123 };
          const profilPrestataireCollection: IProfilPrestataire[] = [
            {
              ...profilPrestataire,
            },
            { id: 456 },
          ];
          expectedResult = service.addProfilPrestataireToCollectionIfMissing(profilPrestataireCollection, profilPrestataire);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a ProfilPrestataire to an array that doesn't contain it", () => {
          const profilPrestataire: IProfilPrestataire = { id: 123 };
          const profilPrestataireCollection: IProfilPrestataire[] = [{ id: 456 }];
          expectedResult = service.addProfilPrestataireToCollectionIfMissing(profilPrestataireCollection, profilPrestataire);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(profilPrestataire);
        });

        it('should add only unique ProfilPrestataire to an array', () => {
          const profilPrestataireArray: IProfilPrestataire[] = [{ id: 123 }, { id: 456 }, { id: 74042 }];
          const profilPrestataireCollection: IProfilPrestataire[] = [{ id: 123 }];
          expectedResult = service.addProfilPrestataireToCollectionIfMissing(profilPrestataireCollection, ...profilPrestataireArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const profilPrestataire: IProfilPrestataire = { id: 123 };
          const profilPrestataire2: IProfilPrestataire = { id: 456 };
          expectedResult = service.addProfilPrestataireToCollectionIfMissing([], profilPrestataire, profilPrestataire2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(profilPrestataire);
          expect(expectedResult).toContain(profilPrestataire2);
        });

        it('should accept null and undefined values', () => {
          const profilPrestataire: IProfilPrestataire = { id: 123 };
          expectedResult = service.addProfilPrestataireToCollectionIfMissing([], null, profilPrestataire, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(profilPrestataire);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
