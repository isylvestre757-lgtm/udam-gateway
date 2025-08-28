import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ICompteBancaire, CompteBancaire } from '../compte-bancaire.model';

import { CompteBancaireService } from './compte-bancaire.service';

describe('Service Tests', () => {
  describe('CompteBancaire Service', () => {
    let service: CompteBancaireService;
    let httpMock: HttpTestingController;
    let elemDefault: ICompteBancaire;
    let expectedResult: ICompteBancaire | ICompteBancaire[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(CompteBancaireService);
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

      it('should create a CompteBancaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new CompteBancaire()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a CompteBancaire', () => {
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

      it('should partial update a CompteBancaire', () => {
        const patchObject = Object.assign({}, new CompteBancaire());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of CompteBancaire', () => {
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

      it('should delete a CompteBancaire', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addCompteBancaireToCollectionIfMissing', () => {
        it('should add a CompteBancaire to an empty array', () => {
          const compteBancaire: ICompteBancaire = { id: 123 };
          expectedResult = service.addCompteBancaireToCollectionIfMissing([], compteBancaire);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(compteBancaire);
        });

        it('should not add a CompteBancaire to an array that contains it', () => {
          const compteBancaire: ICompteBancaire = { id: 123 };
          const compteBancaireCollection: ICompteBancaire[] = [
            {
              ...compteBancaire,
            },
            { id: 456 },
          ];
          expectedResult = service.addCompteBancaireToCollectionIfMissing(compteBancaireCollection, compteBancaire);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a CompteBancaire to an array that doesn't contain it", () => {
          const compteBancaire: ICompteBancaire = { id: 123 };
          const compteBancaireCollection: ICompteBancaire[] = [{ id: 456 }];
          expectedResult = service.addCompteBancaireToCollectionIfMissing(compteBancaireCollection, compteBancaire);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(compteBancaire);
        });

        it('should add only unique CompteBancaire to an array', () => {
          const compteBancaireArray: ICompteBancaire[] = [{ id: 123 }, { id: 456 }, { id: 3418 }];
          const compteBancaireCollection: ICompteBancaire[] = [{ id: 123 }];
          expectedResult = service.addCompteBancaireToCollectionIfMissing(compteBancaireCollection, ...compteBancaireArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const compteBancaire: ICompteBancaire = { id: 123 };
          const compteBancaire2: ICompteBancaire = { id: 456 };
          expectedResult = service.addCompteBancaireToCollectionIfMissing([], compteBancaire, compteBancaire2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(compteBancaire);
          expect(expectedResult).toContain(compteBancaire2);
        });

        it('should accept null and undefined values', () => {
          const compteBancaire: ICompteBancaire = { id: 123 };
          expectedResult = service.addCompteBancaireToCollectionIfMissing([], null, compteBancaire, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(compteBancaire);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
