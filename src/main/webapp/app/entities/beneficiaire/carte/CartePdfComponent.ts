import { OnInit, Component, EventEmitter, Output, Input, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Swal, { SweetAlertOptions } from 'sweetalert2';

@Component({ selector: 'jhi-rapport', templateUrl: './CartePdf.component.html' })
export class CartePdfComponent implements OnInit {
  @Output() clickevent = new EventEmitter<string>();

  chemin: any;
  page: any;
  dateDuJour!: string;
  @Input() listBeneficiaire?: any;
  @Input() udam?: any;
  @Input() qrImages?: any;

  @ViewChildren('contentPrint') contentPrintElements!: QueryList<any>;

  constructor(private activeModal: NgbActiveModal) {
    // this.infosRecapEmissionSoldeByEtablissementDTO = [];
  }

  ngOnInit(): void {
    this.dateDuJour = new Date().toLocaleDateString('fr-FR');
  }

  /* setTelelephone(): void{
    
  } */

  showDialog(): void {
    const options: SweetAlertOptions = {
      title: 'Téléchargement en cours ...',
      html: '<img src="../../../../content/images/chargement.gif" alt="Chargement en cours">',
      allowOutsideClick: false,
      showConfirmButton: false,
    };

    Swal.fire(options).then(result => {
      // Votre code à exécuter lorsque la boîte de dialogue est ouverte
      const denyButton = Swal.getDenyButton();
      Swal.showLoading(denyButton!); // Affiche le spinner de chargement en remplaçant le bouton "Annuler"
    });
  }

  close(): void {
    this.clickevent.emit('closed');
    this.activeModal.dismiss('Succès');
    window.location.reload();
  }

  getRange(n: number): number[] {
    return Array.from({ length: n }, (_, index) => index);
  }

  /*  async downloadPDF2(): Promise<void> {
    // Afficher la boîte de dialogue
    this.showDialog();
    const pdfDoc = new jsPDF('p', 'mm', 'a4');
    const promises = [];
    const elements = this.contentPrintElements.toArray();
    const pageHeight = pdfDoc.internal.pageSize.getHeight();
    let currentPageHeight = 0;
    let currentPage = 0;

    for (let index = 0; index < elements.length; index++) {
      const div = elements[index];
      const options = {
        scale: 2, // Augmenter la résolution de l'image
        backgroundColor: null,
      };

      const promise = html2canvas(div.nativeElement, options).then(canvas => {
        const img = canvas.toDataURL('image/png', 2);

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
      });

      promises.push(promise);
    }

    await Promise.all(promises);
    pdfDoc.save(`CARTES.pdf`);
    Swal.close();
  }*/
  async downloadPDF2(): Promise<void> {
    // Afficher la boîte de dialogue
    this.showDialog();
    const pdfDoc = new jsPDF('p', 'mm', 'a4');
    const promises = [];
    const elements = this.contentPrintElements.toArray();
    const pageHeight = pdfDoc.internal.pageSize.getHeight();
    let currentPageHeight = 0;
    let currentPage = 0;

    // Ajouter des règles CSS pour augmenter la taille de la police dans le document HTML
    const style = document.createElement('style');
    style.innerHTML = `
        /* Augmenter la taille de la police */
        body {
            font-size: 18px; /* Modifier la taille de la police selon vos besoins */
        }
    `;
    document?.head.appendChild(style);

    for (let index = 0; index < elements.length; index++) {
      const div = elements[index];
      const options = {
        scale: 2, // Augmenter la résolution de l'image
        backgroundColor: null,
      };

      const promise = html2canvas(div.nativeElement, options).then(canvas => {
        const img = canvas.toDataURL('image/png', 2);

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
      });

      promises.push(promise);
    }

    await Promise.all(promises);
    pdfDoc.save(`CARTES.pdf`);
    Swal.close();
  }

  // Méthode appelée lorsque le bouton "Imprimer" est cliqué
  onDownloadClick(event: Event): void {
    this.showDialog();
    this.downloadPDF2();
  }
}
