import { OnInit, Component, EventEmitter, Output, Input, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Swal, { SweetAlertOptions } from 'sweetalert2';

@Component({ selector: 'jhi-rapport', templateUrl: './CarteIndividuelle.component.html' })
export class CarteIndividuelleComponent implements OnInit {
  @Output() clickevent = new EventEmitter<string>();

  chemin: any;
  page: any;
  dateDuJour!: string;
  @Input() listBeneficiaire?: any;
  @Input() udam?: any;
  @Input() beneficiaireQrUrl?: any;
  @Input() beneficiaire?: any;

  @ViewChildren('contentPrint') contentPrintElements!: QueryList<any>;

  constructor(private activeModal: NgbActiveModal) {
    // this.infosRecapEmissionSoldeByEtablissementDTO = [];
  }

  ngOnInit(): void {
    this.dateDuJour = new Date().toLocaleDateString('fr-FR');
  }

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

  async downloadPDF2(): Promise<void> {
    // Afficher la boîte de dialogue
    this.showDialog();
    const pdfDoc = new jsPDF('p', 'mm', 'a4');
    const promises = [];

    // set your desired height
    window.resizeTo(1500, 750);
    const elements = this.contentPrintElements.toArray();
    elements.forEach(e => {
      console.log(window.innerWidth, 'width');
      console.log(window.innerHeight, 'heigth');

      //window.resizeTo(self.innerWidth, self.innerHeight); // 50% of the viewport width
      //window.innerHeight = self.innerHeight; // 50% of the viewport height
      // e.nativeElement.style.width = `${width}px`;
      // e.nativeElement.style.height = `${height}px`;
    });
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
        const img = canvas.toDataURL('image/png', 1);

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

    // POSITION 4 - Dernière attente avant sauvegarde
    await new Promise(resolve => setTimeout(resolve, 1000));

    pdfDoc.save(`CARTES.pdf`);
    Swal.close();
  }
  // Méthode appelée lorsque le bouton "Imprimer" est cliqué
  onDownloadClick(event: Event): void {
    this.showDialog();
    this.downloadPDF2();
  }
}
