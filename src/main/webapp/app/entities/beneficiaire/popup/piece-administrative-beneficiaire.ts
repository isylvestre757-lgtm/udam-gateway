import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, Validators } from '@angular/forms';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DocumentAdministratif, IDocumentAdministratif } from 'app/entities/document-administratif/document-administratif.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { DocumentAdministratifService } from 'app/entities/document-administratif/service/document-administratif.service';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  templateUrl: './piece-administrative-beneficiaire.html',
})
export class PieceAdministrativeBeneficiaireComponent {
  @Input() idProprietaire?: number;
  @Input() typeEntite?: string;
  @Output() clickevent = new EventEmitter<string>();
  @Output() piece?: IDocumentAdministratif;
  isSaving = false;

  editForm = this.fb.group({
    typePiece: [null, [Validators.required]],
    nomPiece: [null, [Validators.required]],
    fichier: [null, [Validators.required]],
    fichierContentType: [null, [Validators.required]],
  });

  file?: File;

  constructor(
    protected documentAdministratifService: DocumentAdministratifService,
    protected eventManager: EventManager,
    protected dataUtils: DataUtils,
    public activeModal: NgbActiveModal,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
  }

  save(): void {
    this.isSaving = true;
    const documentAdministratif = this.createFromForm();
    this.subscribeToSaveResponse(this.documentAdministratifService.create(documentAdministratif));
  }

  close(): void {
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  incomingfile(event: any): void {
    this.file = event.target.files[0];
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(
          new EventWithContent<AlertError>('gestamogatewayApp.error', { message: err.message })
        ),
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  protected createFromForm(): IDocumentAdministratif {
    return {
      ...new DocumentAdministratif(),
      proprietaireId: this.idProprietaire,
      typeEntite: this.typeEntite,
      typeDocument: this.editForm.get(['typePiece'])!.value,
      nomDocument: this.editForm.get(['nomPiece'])!.value,
      fichier: this.editForm.get(['fichier'])!.value,
      fichierContentType: this.editForm.get(['fichierContentType'])!.value,
    };
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IDocumentAdministratif>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      (res: any) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res.error.errorKey !== undefined ? res.error.errorKey : null)
    );
  }

  protected onSaveSuccess(ad: IDocumentAdministratif): void {
    this.isSaving = false;
    this.piece = ad;
    this.clickevent.emit('success ajout');

    // console.log('this.piece.id',this.piece.id);
    // alert(this.piece.id);
  }

  protected onSaveError(msgErreur: string): void {
    // Api for inheritance.
    this.clickevent.emit('echec ajout');
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
    this.close();
  }
}
