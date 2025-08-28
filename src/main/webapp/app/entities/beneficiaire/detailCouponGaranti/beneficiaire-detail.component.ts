import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IBeneficiaire } from '../beneficiaire.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { FormBuilder } from '@angular/forms';
import htmlToPdfmake from 'html-to-pdfmake';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'jhi-beneficiaire-detail',
  templateUrl: './beneficiaire-detail.component.html',
})
export class BeneficiaireDetailCouponGarantiComponent implements OnInit {
  beneficiaire: IBeneficiaire | null = null;
  documentDefinition: any;
  editForm = this.fb.group({
    id: [],
    code: [],
    nom: [],
    prenom: [],
    adresse: [],
    dateNaissance: [],
    lieuNaissance: [],
    telephone: [],
    email: [],
    sexe: [],
    photo: [],
    photoContentType: [],
    numeroPiece: [],
    activitePrincipal: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    typeBeneficiaire: [],
    typePiece: [],
    groupe: [],
  });
  @ViewChild('content', { static: false }) content!: ElementRef;

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected dataUtils: DataUtils,
    protected eventManager: EventManager,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.beneficiaire = beneficiaire;
    });
    //alert(this.beneficiaire)
  }
  //pour l'impression des cartes des beneficiaires
  public downloadPdf(): void {
    const pdfTable = this.content.nativeElement;
    const html = htmlToPdfmake(pdfTable.innerHTML.fontsize(-10));
    this.documentDefinition = {
      pageSize: 'B6',
      pageMargins: [15, 10, 15, 20],
      content: html,
    };
    pdfMake.createPdf(this.documentDefinition).open();
  }
  previousState(): void {
    window.history.back();
  }
  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }
  openFichier(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(
          new EventWithContent<AlertError>('gestudamgatewayApp.error', { message: err.message })
        ),
    });
  }
}
