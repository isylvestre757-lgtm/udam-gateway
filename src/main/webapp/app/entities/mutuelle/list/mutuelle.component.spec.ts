import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { MutuelleService } from '../service/mutuelle.service';

import { MutuelleComponent } from './mutuelle.component';

describe('Component Tests', () => {
  describe('Mutuelle Management Component', () => {
    let comp: MutuelleComponent;
    let fixture: ComponentFixture<MutuelleComponent>;
    let service: MutuelleService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [MutuelleComponent],
      })
        .overrideTemplate(MutuelleComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(MutuelleComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(MutuelleService);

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
      expect(comp.mutuelles?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
