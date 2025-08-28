import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';

import { HistoriquebenefquitteComponent } from './historiquebenefquitte.component';

describe('Component Tests', () => {
  describe('Historiquebenefquitte Management Component', () => {
    let comp: HistoriquebenefquitteComponent;
    let fixture: ComponentFixture<HistoriquebenefquitteComponent>;
    let service: HistoriquebenefquitteService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [HistoriquebenefquitteComponent],
      })
        .overrideTemplate(HistoriquebenefquitteComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(HistoriquebenefquitteComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(HistoriquebenefquitteService);

      const headers = new HttpHeaders().append('link', 'link;link');
      spyOn(service, 'query').and.returnValue(
        of(
          new HttpResponse({
            body: [{ id: 123 }],
            headers,
          })
        )
      );
    });

    it('Should call load all on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(service.query).toHaveBeenCalled();
      expect(comp.historiquebenefquittes?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
