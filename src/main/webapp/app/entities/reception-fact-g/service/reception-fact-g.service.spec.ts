import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ReceptionFactGService } from './reception-fact-g.service';
import { IFactureGlobale, FactureGlobale } from '../../../shared/model/facture-globale.model';

describe('Service Tests', () => {
  describe('ReceptionFactG Service', () => {
    let service: ReceptionFactGService;
    let httpMock: HttpTestingController;
    let elemDefault: IFactureGlobale;
    let expectedResult: IFactureGlobale | IFactureGlobale[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(ReceptionFactGService);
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

      it('should create a FactureGlobale', () => {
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

      it('should update a ReceptionFactG', () => {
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

      it('should partial update a ReceptionFactG', () => {
        const patchObject = Object.assign({}, new FactureGlobale());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        //service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of ReceptionFactG', () => {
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

      it('should delete a ReceptionFactG', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addReceptionFactGToCollectionIfMissing', () => {
        it('should add a ReceptionFactG to an empty array', () => {
          const receptionFactG: IFactureGlobale = { id: 123 };
          expectedResult = service.addReceptionFactGToCollectionIfMissing([], receptionFactG);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(receptionFactG);
        });

        it('should not add a ReceptionFactG to an array that contains it', () => {
          const receptionFactG: IFactureGlobale = { id: 123 };
          const receptionFactGCollection: IFactureGlobale[] = [
            {
              ...receptionFactG,
            },
            { id: 456 },
          ];
          expectedResult = service.addReceptionFactGToCollectionIfMissing(receptionFactGCollection, receptionFactG);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a ReceptionFactG to an array that doesn't contain it", () => {
          const receptionFactG: IFactureGlobale = { id: 123 };
          const receptionFactGCollection: IFactureGlobale[] = [{ id: 456 }];
          expectedResult = service.addReceptionFactGToCollectionIfMissing(receptionFactGCollection, receptionFactG);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(receptionFactG);
        });

        it('should add only unique ReceptionFactG to an array', () => {
          const receptionFactGArray: IFactureGlobale[] = [{ id: 123 }, { id: 456 }, { id: 97039 }];
          const receptionFactGCollection: IFactureGlobale[] = [{ id: 123 }];
          expectedResult = service.addReceptionFactGToCollectionIfMissing(receptionFactGCollection, ...receptionFactGArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const receptionFactG: IFactureGlobale = { id: 123 };
          const receptionFactG2: IFactureGlobale = { id: 456 };
          expectedResult = service.addReceptionFactGToCollectionIfMissing([], receptionFactG, receptionFactG2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(receptionFactG);
          expect(expectedResult).toContain(receptionFactG2);
        });

        it('should accept null and undefined values', () => {
          const receptionFactG: IFactureGlobale = { id: 123 };
          expectedResult = service.addReceptionFactGToCollectionIfMissing([], null, receptionFactG, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(receptionFactG);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
