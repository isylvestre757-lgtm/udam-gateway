import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  templateUrl: './errorMessage.component.html',
})
export class ErrorMessageComponent implements OnInit {
  @Output() clickevent = new EventEmitter<string>();
  @Input() message?: string;

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected fb: FormBuilder,
    public activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    console.log('');
  }

  close(): void {
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }
}
