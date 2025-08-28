import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { SaisieFactGService } from './saisie-fact-g.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

describe('Service Tests', () => {
  describe('SaisieFactG Service', () => {
    let service: SaisieFactGService;
    let httpMock: HttpTestingController;
    let elemDefault: IFactureGlobale;
    let expectedResult: IFactureGlobale | IFactureGlobale[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(SaisieFactGService);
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

      it('should create a SaisieFactG', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new FactureGlobale()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a SaisieFactG', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        //  service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a FactureGlobale', () => {
        const patchObject = Object.assign({}, new FactureGlobale());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        //  service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of SaisieFactG', () => {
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

      it('should delete a SaisieFactG', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addSaisieFactGToCollectionIfMissing', () => {
        it('should add a SaisieFactG to an empty array', () => {
          const saisieFactG: IFactureGlobale = { id: 123 };
          expectedResult = service.addSaisieFactGToCollectionIfMissing([], saisieFactG);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(saisieFactG);
        });

        it('should not add a SaisieFactG to an array that contains it', () => {
          const saisieFactG: IFactureGlobale = { id: 123 };
          const saisieFactGCollection: IFactureGlobale[] = [
            {
              ...saisieFactG,
            },
            { id: 456 },
          ];
          expectedResult = service.addSaisieFactGToCollectionIfMissing(saisieFactGCollection, saisieFactG);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a SaisieFactG to an array that doesn't contain it", () => {
          const saisieFactG: IFactureGlobale = { id: 123 };
          const saisieFactGCollection: IFactureGlobale[] = [{ id: 456 }];
          expectedResult = service.addSaisieFactGToCollectionIfMissing(saisieFactGCollection, saisieFactG);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(saisieFactG);
        });

        it('should add only unique SaisieFactG to an array', () => {
          const saisieFactGArray: IFactureGlobale[] = [{ id: 123 }, { id: 456 }, { id: 92556 }];
          const saisieFactGCollection: IFactureGlobale[] = [{ id: 123 }];
          expectedResult = service.addSaisieFactGToCollectionIfMissing(saisieFactGCollection, ...saisieFactGArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const saisieFactG: IFactureGlobale = { id: 123 };
          const saisieFactG2: IFactureGlobale = { id: 456 };
          expectedResult = service.addSaisieFactGToCollectionIfMissing([], saisieFactG, saisieFactG2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(saisieFactG);
          expect(expectedResult).toContain(saisieFactG2);
        });

        it('should accept null and undefined values', () => {
          const saisieFactG: IFactureGlobale = { id: 123 };
          expectedResult = service.addSaisieFactGToCollectionIfMissing([], null, saisieFactG, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(saisieFactG);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
