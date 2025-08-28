import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { IStatistiqueImportation } from 'app/shared/model/statistiques-importation';

@Component({
  templateUrl: './statistique-importation.html',
})
export class StatistiqueImportationComponent {
  @Input() statistiqueImportation?: IStatistiqueImportation;
  @Output() clickevent = new EventEmitter<string>();
  isSaving = false;

  constructor(protected eventManager: EventManager, public activeModal: NgbActiveModal) {}

  ngOnInit(): void {
    this.isSaving = false;
  }

  close(): void {
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }
}
