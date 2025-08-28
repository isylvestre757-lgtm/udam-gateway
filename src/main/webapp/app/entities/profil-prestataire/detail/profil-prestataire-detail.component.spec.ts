import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { ProfilPrestataireDetailComponent } from './profil-prestataire-detail.component';

describe('Component Tests', () => {
  describe('ProfilPrestataire Management Detail Component', () => {
    let comp: ProfilPrestataireDetailComponent;
    let fixture: ComponentFixture<ProfilPrestataireDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [ProfilPrestataireDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ profilPrestataire: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(ProfilPrestataireDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(ProfilPrestataireDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load profilPrestataire on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.profilPrestataire).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
