import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { IBeneficiaire } from '../beneficiaire.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { FormBuilder } from '@angular/forms';
import htmlToPdfmake from 'html-to-pdfmake';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import Swal from 'sweetalert2';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { BeneficiaireService } from '../service/beneficiaire.service';
import { Statut } from 'app/entities/enumerations/statut.model';
import { JhiAlertService } from 'ng-jhipster';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { SaveBenefRejetDialogComponent } from '../save-benef-rejet-dialog.component';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { BeneficiaireRejet, IBeneficiaireRejet } from 'app/shared/model/beneficiaire-rejet.model';
import * as QRCode from 'qrcode';
import { Observable } from 'rxjs';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { CartePdfComponent } from 'app/entities/beneficiaire/carte/CartePdfComponent';
import { CarteIndividuelleComponent } from 'app/entities/beneficiaire/carte/CarteIndividuelleComponent';
import { ILocalite } from 'app/shared/model/localite.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { LocaliteService } from 'app/entities/localite';
import { get } from 'node:http';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'jhi-beneficiaire-detail',
  templateUrl: './beneficiaire-detail.component.html',
})
export class BeneficiaireDetailComponent implements OnInit {
  beneficiaire: IBeneficiaire | null = null;
  beneficiaireRejet!: IBeneficiaireRejet;
  documentDefinition: any;
  roleMetier?: string = '';
  motifRejet!: IMotifRejetFacture;
  commentaire: any;
  isRejected = false;
  ngbModalRef!: NgbModalRef | null;
  date1: any;
  date2: any;
  listBeneficiaire: any;
  showHiddenContent = false;
  showHiddenContent1 = false;
  qrData: any = 'initial data';
  qrImage!: string;
  qrImages: any[] = [];
  qrImageObj: any;
  beneficiaireQrUrl!: string;
  udam: any;
  modalRef!: NgbModalRef;
  nomPrenom!: string;
  dateDuJour!: string;

  regions?: ILocalite;
  departements?: ILocalite;

  region?: string;
  departement?: string;

  currentStructure?: IUserInfos;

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
  @ViewChild('qrcode', { static: true }) qrcode!: ElementRef;

  @ViewChild('swiperContainer') swiperContainer!: ElementRef;

  // @ViewChildren('contentPrint') contentPrintElements!: QueryList<any>;

  @ViewChildren('contentPrint') contentPrintElements!: QueryList<ElementRef>;

  private CODE_REGION = 'RG';
  private CODE_DEPT = 'DP';

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected dataUtils: DataUtils,
    protected stateStorageService: StateStorageService,
    protected eventManager: EventManager,
    protected beneficiaireService: BeneficiaireService,
    protected modalService: NgbModal,
    protected jhiAlertService: JhiAlertService,
    protected confirmationDialogService: ConfirmationDialogService,
    protected fb: FormBuilder,
    protected localiteService: LocaliteService
  ) {}

  ngOnInit(): void {
    //this.getAllRegion();
    //this.getAllDepartement();
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.beneficiaire = beneficiaire;
      console.log('benef', beneficiaire.statut);
      if (
        this.beneficiaire!.regionId !== null &&
        this.beneficiaire!.departementId !== undefined &&
        this.beneficiaire!.regionId !== undefined &&
        this.beneficiaire!.departementId !== null
      ) {
        this.getRegAndDept(this.beneficiaire!.regionId, this.beneficiaire!.departementId);
      } else {
        this.region = 'N/A';
        this.departement = 'N/A';
      }
    });

    this.dateDuJour = new Date().toLocaleDateString('fr-FR');
    this.udam = this.stateStorageService.getUserInfos().libelleStructure;

    this.alerterAvantDate();

    console.log('region', this.region);
    console.log('departement', this.departement);
  }

  getRegion(id: number): void {
    this.localiteService.find(id).subscribe((res: HttpResponse<ILocalite>) => {
      if (res.body) {
        this.regions = res.body;
        this.region = this.regions.libelle;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getDepartement(id: number): void {
    this.localiteService.find(id).subscribe((res: HttpResponse<ILocalite>) => {
      if (res.body) {
        this.departements = res.body;
        this.departement = this.departements.libelle;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getRegAndDept(region: number, departement: number): void {
    this.getRegion(region);
    this.getDepartement(departement);
  }

  adhereerToday(): any {
    this.date1 = this.beneficiaire!.dateFinc;
    this.date2 = new Date();
    //Math.ceil((this.date1 - this.date2)/(1000*60*60*24));
    // console.log(Math.ceil((this.date1 - this.date2)/(1000*60*60*24)) , " days");
    return Math.ceil((this.date1 - this.date2) / (1000 * 60 * 60 * 24));
  }

  /*  generateQRCode(text: string): void {
    if (this.qrcode) {
        this.qrCode = new QRCode(this.qrcode.nativeElement, {
            text,
            width: 200,
            height: 200
        });
    } else {
        console.error('Element #qrcode not found or not initialized yet.');
    }
} */

  //alerter 2 mois avant la fin de la cotisation
  alerterAvantDate(): any {
    if (this.beneficiaire!.dateDebutc !== null && this.beneficiaire!.dateFinc !== null && this.adhereerToday() <= 60) {
      Swal.fire({
        icon: 'warning',
        title: 'Info',
        text: 'Votre carte va bien expirer',
      });
    }
  }

  // pour l'impression des cartes des beneficiaires
  public downloadPdf(): void {
    const pdfTable = this.content.nativeElement;
    const html = htmlToPdfmake(pdfTable.innerHTML.fontsize(1));
    this.documentDefinition = {
      pageSize: 'B6',
      pageMargins: [15, 10, 200, 20],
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

  confirmationValidationBeneficiaire(beneficiaireId: number): void {
    //console.log("beneficiaireId",beneficiaireId)
    this.confirmationDialogService
      .confirm('Confirmation Validation bénéficiaire..', 'Etes vous sur de bien vouloir valider cette bénéficiaire ... ?')

      .then(confirmed => {
        if (confirmed) {
          this.traitementBenef(beneficiaireId);
        }
      })
      .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));
  }

  traitementBenef(beneficiaireId: number): void {
    this.beneficiaireService.find(beneficiaireId).subscribe(
      (res: HttpResponse<IBeneficiaire>) => {
        if (res.body) {
          this.beneficiaire = res.body;
          this.beneficiaire.statut = Statut.VALIDE;
          this.beneficiaireService.update(this.beneficiaire).subscribe(
            (res1: HttpResponse<IBeneficiaire>) => {
              this.onSuccess('Facture globale traitée !');
              this.previousState();
            },
            (res1: HttpErrorResponse) => {
              this.onError('Impossible de traiter cette facture globale !');
            }
          );
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
      }
    );
  }

  dialogRejetBeneficiaire(beneficiaireId: any): void {
    this.ngbModalRef = this.modalService.open(SaveBenefRejetDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    //  this.ngbModalRef.componentInstance.factureIndividuelId = factureIndividuelId;
    this.ngbModalRef.componentInstance.beneficiaire = this.beneficiaire;

    this.ngbModalRef.componentInstance.clickevent.subscribe((emit: string) => {
      if (emit === 'valider') {
        this.motifRejet = this.ngbModalRef?.componentInstance.motifRejet;
        this.commentaire = this.ngbModalRef?.componentInstance.commentaire;
        this.rejeterBeneficiaires(beneficiaireId);
      }
    });

    this.ngbModalRef;
  }

  rejeterBeneficiaires(beneficiaireId: number): void {
    this.beneficiaireService.find(beneficiaireId).subscribe(
      (res: HttpResponse<IBeneficiaire>) => {
        if (res.body) {
          this.beneficiaire = res.body;
          this.beneficiaire.statut = Statut.REJETE;
          this.beneficiaireService.update(this.beneficiaire).subscribe(
            (res1: HttpResponse<IBeneficiaire>) => {
              this.isRejected = true;
              //ENREGISTREMENT LIGNE FACTURE GLOBAL REJET
              this.beneficiaireRejet = new BeneficiaireRejet();
              this.beneficiaireRejet.beneficiaire = this.beneficiaire;
              this.beneficiaireRejet.motifRejetbenef = this.motifRejet;
              this.beneficiaireRejet.commentaire = this.commentaire;
              this.subscribeToSaveResponse(this.beneficiaireService.createRejet(this.beneficiaireRejet));
            },
            (res1: HttpErrorResponse) => {
              this.onError('Impossible de rejeter cette facture globale !');
            }
          );
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
      }
    );
  }

  findListeBeneficiaire(structureId: any, titulaireId: any): any {
    this.beneficiaireService.getListeCarteBeneficiaire(structureId, titulaireId).subscribe((res: any) => {
      this.listBeneficiaire = res.body;
      this.qrImages = [];
      let nomPrenom: string;
      // Boucle à travers les agents et générer le code QR pour chaque agent
      this.listBeneficiaire.forEach((info: any) => {
        info.carteList.forEach((agent: any) => {
          //   nomPrenom = ` ${agent.prenom as string} ${agent.nom as string} ${agent.code as string}  ${agent.dateDebutc as string} au ${agent.dateFinc as string} `;

          // Utilisation de sauts de ligne pour séparer chaque variable
          nomPrenom = `${agent.prenom as string}\n${agent.nom as string}\n${agent.code as string}\n${agent.dateDebutc as string} au ${
            agent.dateFinc as string
          }`;

          QRCode.toDataURL(nomPrenom)
            .then(url => {
              // Créer un objet contenant le code QR et l'agent correspondant
              const qrImageObj = { url, agent, nomPrenom };
              this.qrImages.push(qrImageObj);
            })
            .catch(err => {
              console.error(err);
            });
        });
      });

      this.modalRef = this.modalService.open(CartePdfComponent, {
        size: 'xl',
        backdrop: 'static',
      });
      const contentComponentInstance = this.modalRef.componentInstance;
      contentComponentInstance.listBeneficiaire = this.listBeneficiaire;
      contentComponentInstance.udam = this.udam;
      contentComponentInstance.qrImages = this.qrImages;
    });
  }

  findListeBeneficiaireIndiv(id: any): void {
    this.beneficiaireService.find(id).subscribe((res: any) => {
      this.beneficiaire = res.body;

      // Assuming you generate the QR code URL from beneficiaire data
      const qrsegment = {
        prenom: this.beneficiaire?.prenom,
        nom: this.beneficiaire?.nom,
        code: this.beneficiaire?.code,
        periodeCouverture: `${this.beneficiaire?.dateDebutc as string} - ${this.beneficiaire?.dateFinc as string}`,
      };

      //const num = QRCode.

      //QRCode.toDataURL(qrsegment)

      this.nomPrenom = `Nom : ${this.beneficiaire?.prenom as string}   ${this.beneficiaire?.nom as string} ; Code :  ${
        this.beneficiaire?.code as string
      }    ;Periode couverture :    Du ${this.beneficiaire?.dateDebutc as string} au ${this.beneficiaire?.dateFinc as string}`;

      const qrData = JSON.stringify(this.nomPrenom); // Convert beneficiaire data to string
      QRCode.toDataURL(qrData)
        .then(url => {
          this.beneficiaireQrUrl = url; // Assign generated QR code URL to property
          this.modalRef = this.modalService.open(CarteIndividuelleComponent, {
            size: 'xl',
            backdrop: 'static',
          });
          const contentComponentInstance = this.modalRef.componentInstance;
          contentComponentInstance.listBeneficiaire = this.listBeneficiaire;
          contentComponentInstance.udam = this.udam;
          contentComponentInstance.beneficiaireQrUrl = this.beneficiaireQrUrl;
          contentComponentInstance.beneficiaire = this.beneficiaire;
        })
        .catch(err => {
          console.error('Error generating QR code:', err);
        });
    });
  }

  getRange(n: number): number[] {
    return Array.from({ length: n }, (_, index) => index);
  }

  async downloadPDF2(): Promise<void> {
    const pdfDoc = new jsPDF('p', 'mm', 'a4');
    const promises = [];
    const elements = this.contentPrintElements.toArray();
    const pageHeight = pdfDoc.internal.pageSize.getHeight();
    let currentPageHeight = 0;
    let currentPage = 0;

    for (let index = 0; index < elements.length; index++) {
      const div = elements[index];
      const options = {
        scale: 2, // Increase scale for better quality
        backgroundColor: null,
      };

      const promise = html2canvas(div.nativeElement, options)
        .then(canvas => {
          const img = canvas.toDataURL('image/png', 1.0);

          const lineHeight = 1.15;
          const imgHeight = (canvas.height * 190) / canvas.width;
          const bufferX = 10;
          const bufferY = 10;

          if (currentPageHeight + imgHeight * lineHeight > pageHeight - 20) {
            pdfDoc.addPage();
            currentPage++;
            currentPageHeight = 0;
          }

          pdfDoc.addImage(img, 'PNG', bufferX, bufferY + currentPageHeight, 190, imgHeight * lineHeight, '', 'FAST');
          currentPageHeight += imgHeight * lineHeight + 10;
        })
        .catch(error => {
          console.error('Error capturing element for PDF:', error);
        });

      promises.push(promise);
    }

    try {
      await Promise.all(promises);
      pdfDoc.save(`Cartes_beneficiaires.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IBeneficiaireRejet>>): void {
    result.subscribe(
      (res: HttpResponse<IBeneficiaireRejet>) => this.onSaveSuccess()
      //(res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onError(errorMessage: string): void {
    console.log('dans err', errorMessage);
    this.jhiAlertService.error(errorMessage, null);
  }

  protected onSuccess(successMessage: string): void {
    this.jhiAlertService.info(successMessage, null);
  }
}
