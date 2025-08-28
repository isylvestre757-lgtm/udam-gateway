import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ITitulaire, Titulaire } from '../titulaire.model';

import { TitulaireService } from './titulaire.service';

describe('Service Tests', () => {
  describe('Titulaire Service', () => {
    let service: TitulaireService;
    let httpMock: HttpTestingController;
    let elemDefault: ITitulaire;
    let expectedResult: ITitulaire | ITitulaire[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TitulaireService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
        numero: 0,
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

      it('should create a Titulaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new Titulaire()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Titulaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            numero: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a Titulaire', () => {
        const patchObject = Object.assign(
          {
            numero: 1,
          },
          new Titulaire()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Titulaire', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            numero: 1,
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

      it('should delete a Titulaire', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTitulaireToCollectionIfMissing', () => {
        it('should add a Titulaire to an empty array', () => {
          const titulaire: ITitulaire = { id: 123 };
          expectedResult = service.addTitulaireToCollectionIfMissing([], titulaire);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(titulaire);
        });

        it('should not add a Titulaire to an array that contains it', () => {
          const titulaire: ITitulaire = { id: 123 };
          const titulaireCollection: ITitulaire[] = [
            {
              ...titulaire,
            },
            { id: 456 },
          ];
          expectedResult = service.addTitulaireToCollectionIfMissing(titulaireCollection, titulaire);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Titulaire to an array that doesn't contain it", () => {
          const titulaire: ITitulaire = { id: 123 };
          const titulaireCollection: ITitulaire[] = [{ id: 456 }];
          expectedResult = service.addTitulaireToCollectionIfMissing(titulaireCollection, titulaire);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(titulaire);
        });

        it('should add only unique Titulaire to an array', () => {
          const titulaireArray: ITitulaire[] = [{ id: 123 }, { id: 456 }, { id: 24121 }];
          const titulaireCollection: ITitulaire[] = [{ id: 123 }];
          expectedResult = service.addTitulaireToCollectionIfMissing(titulaireCollection, ...titulaireArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const titulaire: ITitulaire = { id: 123 };
          const titulaire2: ITitulaire = { id: 456 };
          expectedResult = service.addTitulaireToCollectionIfMissing([], titulaire, titulaire2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(titulaire);
          expect(expectedResult).toContain(titulaire2);
        });

        it('should accept null and undefined values', () => {
          const titulaire: ITitulaire = { id: 123 };
          expectedResult = service.addTitulaireToCollectionIfMissing([], null, titulaire, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(titulaire);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
