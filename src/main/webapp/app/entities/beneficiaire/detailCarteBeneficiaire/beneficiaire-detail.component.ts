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
import * as dayjs from 'dayjs';
import { BeneficiaireService } from '../service/beneficiaire.service';
import { HttpResponse } from '@angular/common/http';
import { IStructure } from 'app/shared/model/structure.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';

pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'jhi-beneficiaire-detail',
  templateUrl: './beneficiaire-detail.component.html',
})
export class BeneficiaireDetailCarteBeneficiaireComponent implements OnInit {
  beneficiaire: IBeneficiaire | null = null;
  documentDefinition: any;
  documentDefinitionn: any;
  enceint: any;
  date?: string;
  dateDebut?: string;
  dateFin?: string;
  dateFinn?: Date;
  newAdherent?: string;
  today = dayjs();
  date1: any;
  date2: any;
  dateFin2: any;
  dateDebutNormal?: Date;
  dateFinCotisation?: Date;
  structure?: IStructure | null;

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
    protected beneficiaireService: BeneficiaireService,
    protected stateStorageService: StateStorageService,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // console.error('mmmmmstructur', this.stateStorageService.getUserInfos().idStructure);
    this.beneficiaireService
      .findStructure(this.stateStorageService.getUserInfos().idStructure!)
      .subscribe((res: HttpResponse<IStructure>) => {
        this.structure = res.body;
        console.log('ma verifier', res.body);
      });

    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.beneficiaire = beneficiaire;
    });
    this.enceint = this.beneficiaire?.enceinte;
    //this.date = this.dateNaissance().split('-');
    this.dateDebut = this.dateDebutc().split('-');
    this.dateFin = this.dateFinc().split('-');

    if (this.dateDebut && this.dateFin) {
      this.dateDebut = this.dateDebut[2] + '/' + this.dateDebut[1] + '/' + this.dateDebut[0];
      this.dateFin = this.dateFin[2] + '/' + this.dateFin[1] + '/' + this.dateFin[0];
    }

    if (this.date) {
      this.date = this.date[2] + '/' + this.date[1] + '/' + this.date[0];
      console.log('this.date', this.date[2] + '/' + this.date[1] + '/' + this.date[0]);
    }
    console.log('this.beneficiaire?.structureId!', this.beneficiaire?.structureId);
    if (this.beneficiaire?.structureId) {
      this.getStructureByid(this.beneficiaire?.structureId);
    }
  }

  //Methode pour ajouter des jours à une date
  addDays(date: Date, days: number): Date {
    console.log('date addDays', date, 'days', days);
    date.setDate(date.getDate() + days);
    console.log('date2', date);
    return date;
  }

  getStructureByid(id: number): void {
    console.log('id', id);
    if (id) {
      this.beneficiaireService.findStructure(id).subscribe((res: HttpResponse<IStructure>) => {
        this.structure = res.body;
        console.log('this.structurennn', this.structure?.photo);
      });
    }
  }

  enceinte(): string {
    if (this.beneficiaire?.sexe === 'FEMININ') {
      if (this.beneficiaire?.enceinte === true) {
        return 'Enceinte';
      } else {
        return 'NON Enceinte';
      }
    }
    return '';
  }

  /* dateNaissance(): any {
    return this.beneficiaire?.dateNaissance;
  }*/

  dateDebutc(): any {
    return this.beneficiaire?.dateDebutc;
  }

  dateFinc(): any {
    return this.beneficiaire?.dateFinc;
  }

  //date d'un nouveau adherent
  dateDiff(): any {
    this.beneficiaire?.dateUpdate;
  }

  //Fonction retournant Nombre de jour de difference entre l'adherent et le nouveau bénéficiaire
  adhereerToday(): any {
    // this.date1 = new Date(this.beneficiaire?.dateInsert);
    this.date2 = new Date(this.beneficiaire?.cotisation?.dateDebut);
    console.log(' this.date1 adhererToday', this.date1, ' this.date2 adhererToday', this.date2);
    //Math.ceil((this.date1 - this.date2)/(1000*60*60*24));
    // console.log(Math.ceil((this.date1 - this.date2)/(1000*60*60*24)) , " days");
    return Math.ceil((this.date1 - this.date2) / (1000 * 60 * 60 * 24));
  }

  public downloadPdffLogo(): void {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC', // Adjust the time zone as needed
    };

    const dateNaissance = this.beneficiaire?.dateNaissance
      ? new Date(this.beneficiaire.dateNaissance).toLocaleDateString('fr-FR', options)
      : '';

    this.documentDefinitionn = {
      pageSize: 'B6',
      //pageMargins: [20, 0, 20, 0],

      content: [
        {
          columns: [
            {
              text: 'Carte Bénéficiaire :',
              bold: true,
              fontSize: 10,
              alignment: 'center',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.photoContentType ?? 'null'};base64,${this.beneficiaire?.photo ?? 'null'}`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        //  'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',
        {
          columns: [
            {
              text: `Nom & Prénom  :                          ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Code Bénéficiaire  :                      ${this.beneficiaire?.code ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          /*  columns: [
            {
              text: `Date et Lieu de Naissance  :       ${this.beneficiaire?.dateNaissance as string} à  ${
                this.beneficiaire?.lieuNaissance ?? ''
              } `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ], */

          columns: [
            {
              text: `Date et Lieu de Naissance  :       ${dateNaissance} à  ${this.beneficiaire?.lieuNaissance ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Adresse:                                          ${this.beneficiaire?.adresse ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Téléphone :                                      ${this.beneficiaire?.telephone ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Lien avec l'adherent :                      ${this.beneficiaire?.relation?.libelle ?? ''} ${
                this.beneficiaire?.autreRelation ?? ''
              }`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          text: `${this.enceinte() ?? ''}`,
          fontSize: 10,
          alignment: 'left',
        },
        '\n',
        {
          text: `Signature et cachet : `,
          bold: false,
          fontSize: 10,
          alignment: 'right',
        },
        '\n',
        {
          image: `data:${this.structure?.signatureContentType ?? 'null'};base64,${this.structure?.signature ?? 'null'}`,
          width: 80,
          height: 40,
          alignment: 'right',
        },
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        {
          text: `Coupon de garantie  : `,
          bold: false,
          fontSize: 12,
          alignment: 'center',
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.typeBeneficiaire?.photoContentType ?? ''};base64,${
                this.beneficiaire?.typeBeneficiaire?.photo ?? 0
              }`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        // 'data:image/jpg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUTExMWFhUWGRcYGRgYGBodHhodGhgYGBsaGh0fHiggGB0lHh0YIjEhJSkrLi4wGB8zODMtNygtLisBCgoKDg0OGxAQGy8mICUtLS0vLS8vLS0tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAABgQFAQMHAgj/xABGEAACAQIEAwYDBgMHAQYHAAABAgMAEQQFEiExQVEGEyJhcYEykaEHQlKxwdEUI/AzYnKCkrLhwhUWQ3Oi8SQlNDVTY7P/xAAbAQACAwEBAQAAAAAAAAAAAAAABQMEBgIBB//EADURAAEDAwEFBgUEAgMBAAAAAAECAxEABCExBRJBUWETInGBkaEUscHR8CMy4fEVUgYzQlP/2gAMAwEAAhEDEQA/AO2UUUVzXNFFFFFFFFFFFFFFFFFFFFFZoorRJi41cI0iB24KWAY+gvc1vrkvajsfjJMZK6rqSR9SyllAUW21XN108Nhy2rpeHzKHZO/iZgAD41uT1tevASScVA06pSlBSYg461OqszXOkhOm2p/wg2sPM1YyOFFyQAOZO1LGZYnCOLDXcEnUo3JPG5b4v+Kp375abO4tKVcN4/nviplmBV/lmOWZNYBG5BB5EfnUqqLKMzwyKI1JXfi3MnmSNqvgaltHg62DvBRjO7kTQkyKK8JIDwIPoa1YwakZQQCQbb1W5Pg5EclhpFretRu3LiH0NpQSlWquX5+dZkoSUFRORw51c0UUVcqKiiiivaKKKKK8oooooooooooooooooooooooooooooooooooooopWxfaR1lIULoUkeZsbXvTS4uDSxmjwYfSqRq0igbngPNhwLc6XbSW4hAUle4Acnn0AirlmlCllKk7xOn3poFUnartAmCh7xhqdtkThqPn0UcSf3FLq4xpXAllYKTueQ9tharf/ALoQu6PKxkCboDcC9wd97MNhtRa35uSezRjSSRI6xyri7tFMoMKG9GMGPXpyrm3atsa6xTYsnTNqKJwCgafucFuGFr3PWt/YXIMPjWlilLK6qGQqbbXs2xBBsSvzp7+03Ad5gi4G8TK/tfS30N/akfshFLhMThJnAWPEa1U3BuDYb2Ph8RQ2PSrRTC85FZxxjcuRvd4Ymc64+fzpyynsbLDdGxTSQ3uFsRpHkCSAfTbyqPnkSJMUQWCgD3tcnz408SuFBY8ACT7VzqeUuzMeLEn5m9I9tobbSIHeUcnUwBGOk8KZqQlCd1Iq07PYSOVnRxvpBUjiLGxt8xVthspmRe773wXPXYf1yvaqDJsR3cyNyvY+h2/59qfa92Xbs3LEKB3gSCQSCQc5jWpWFbveGopYzTCLGQASTa5vXvBTSqpdd1U2IP8AX5VjMgXeRgLhLAnpyq3yiK0S/wB65+f/ABaqFradrfudlKAJII6d0eOQZnWmrjm6yN6CePzr1HmEZQMWC36kDfpXh8XFJ4VnAP8AdZbny3B+laJ8hhZtRBsBa19ut+v1pWzQxGQiJbINr3Jv578qb3N5c2zYLwSZxgqk8yMCK4YtmnlQgn0ED71Lw+HxAxAH8zUGF2N7ab9eFrU60l5NmzxW13MRNv8ACfL9qcgb7jhUmyC32aignJkg8OUcx14+VF/v74CgNOHH85UUVrmmVFLMwVVFySbAAcSTyrRl2aQ4gEwypIAbHSb2Pn0ptS+RMVLoooooooooooooooooooooooooooor2oWNzJYiFIJPHapMEwdQw4Go2Py5ZDqJIIHEdKpcZirgIlwg2Hn5mkl1tB6zcWp6Cg/sA1Pj05k+VWm2UupATrx5VdYrMo1ViGBIBsBzPSqPLss76CSVt3fUVPmN/qdvSrPKoYXXZfEONzf39KtgLcKnYbXd7rrxSUwYCZIk8STxGRpR2oZBSiQZEk9K5rTD2dzjTaKQ7cFY8vI+VVGaRaJZF6Mfkdx9DWcLhBeNpLiJ2tceX5f+9Zq0W7bvns9QYPKJjPT5U8fSh5rvccjnpOPzNPGYYQTRSRNwkVkPowIrlKxtJlTpuJcFNfbiAzG/oAxY/wCSnbOe2uFw3gDGVxtpj3tbbxMdh9T5VzPE59IZMS8YEa4rZ02bbe4uRxJLG9udbRxQrEXbjcxOYIxyPtgxxrsmAnXFYZHPwyopNjwuNx87il3M8BBFNGneWV9Wosy7f151yw4uTSE7x9A4LqbSN77C9hvWiwqndNNXAG8nIjPSZI8DpUSr+R+3PjXVcpjwj6+8nQaWIA7xRcdeN/lTgMShUlXVrC+zA8K+erUAW4bUWzaLdG6gZ5+sT4TQjaG7jc9/4rtZBEAH3pW/r6/nV9GlgAOQA+VcHwmd4mMjRM/h3AJ1Aega4psyr7S5V2niVx+JPC3yPhPzFc2LIYJ3j/5Sn0kmfEkmrytqNOagjJOfbTpFMef51rvHGfD95h97yHl+dUFTjjcNjJLwEIAhZ9Qsdhf4efLcdaxg8skkKHQdDG2r3sT5Vn79u5duCFZyQImIxpyGRJ58a1Nk6wlkFBxqc+P2/JpjwWVh8IsZ2LeO9uBJuPpYUspmOcQjSMIrRpcDdSSAdrWkudvKn9RYWrnv2kdqdIOEhbxEfzWHIH/wx0J5+W3PbVJt22gCMEAJnoOFZm9fO4VKUQJJxGSfEGo+L7UJmeHbCtbDzsV0amvG5VgdGr7pNrWI4241a/Z92WnwjySTEAsoUIDfgb3JG3p6muednuz8uMZliAsikljwGx0r6sdvmeVdR+zvOmxOG0yEmSE6GJ4kWupPnbY+amu0HeIJpdaK7VxK3B3oMHnGvnTRRRRU1NaKKKKKKKKKKKKKKKKKKKKou0WaSRMqpYXFybX52sP65ivaZ7pw6yOPG1wFHMg2v5CqZv2A4tsmCkSeX5kVzvCYqfmz2ibzsPmbVAOVBolZfitf1vvUTCxT4qztKAlx4RY8DwIH60yqLbCqnwyL5xTjiTuFICZidSSoZxw1qw2+UpATjM0sYKFyx0bMu9jsfSrzAY4SCx2ccRXjH4HX40OlxwPX1pc7RZ6kCa3BXEA2VR9+3M9AOZ/O9U7Zl3Z6+zTmZxwWOn+qwOGih7TuuocTvqxHt9xVvnmNwuEBnmA1NsBa7OQLWUenPYda5PmufySho0JjhJLCO9x/mPPbbbaoWaZlLiJDLKxZj8gOijkPL9aiU1WEKMhI4++vrWcfv3VgpSSE++PlRRRU3L8qmm/s0JH4jsvzPH2vXC1pQN5RgczVJCFLVuoEnkKhUU24Tsdzkl9kH/Uf2rGaYDBYUDWrsx4LqNz5m1gBVD/K25VuolR6D7xTW32FePEAJEngTn2mlOirZMfhb74Ww6iV7/nV/F2bwsyB4y4DcCGv8wwNeubSbby4lQHkfkTVm4/4zfsAFYGev8UlUUzYzsfIN43V/JhpPz3B+lL+KwrxNpkQqfMcfQ8D7VZYumX/APrUD04+mtJ37R5j/sSR14eulaQbbjiNwelPHZXt80QWLEjVGNg6jxL/AIgPjHmN/WkeirCTumRUbTy2zKT9j4jSuwdqe1SxRIuGIlnxG0WnfY7a/nsB18gaTczyRF7rAxqJsbI2uaW5Pd38RBPMW3N/XiwqhyTNWwsveoqM2llGoX0lh8Q8x+RI510/7P8AKkSD+I1iWafxPJe/P4PY3v5+gqwD2lXkqN0YP9DpzJ58B73OQZPHhIVij5bs3NmPFj/WwAFVGHyF8E8smFu/fMWdX0nTuxAUCxt4j1OwqzzHPkhYppZmHsPmf2qmxPaWVvhAQeW5+Z/aqN3tC2QCjfMj/XUfSryg2I6aRwq4y7OhKe7cGOThbz8r8/I1Am7QPFKyNZ1U2vbSduPO1LzyszaixLdSd/nTXl+CixCrM6+Pg2+xI2uR57H3pfb3lxdjs21QtJmTxT1AxIwTQFqUIFXaNcA9d6zWRWK0lTUUUUUV5RRRRRRUTGYFZGRmAIXVcEXuCP3ApUzxi8r2Hhjsuw2UfpvemTPM5hwkfeTNYcFUfEx6KOZ+gqm7HYtsSZMT3ZWOTULMQdw31Fr70r2ja9sEtpxvK7xA5AwT0mKiWpJVuTnXy/uqOOQqbqSD1BsasMPn86/f1D+8AfrsfrUjP8m7o60HgPEfhP7VVYeME3YNoBGoqOF/p86zRRc2rvZhRSfHHjyjyxxqPvJMU24zOhBhf4iYW2B0jiSfhUX5n6b9K4xmuYyYmVpZTdm5clHJR5CrLtZmplk7pZC8MRIQ8Lnmf0Hv1qhrVhxSkCfpr5Y60uu7jtDujQe5or1FGWYKoJYmwA4miKMsQqgkk2AHMmugZDkq4dbmxkYeI9PIeXnzqlfXqLVEnJOg5/xXVjYrulwMAan6eJ9tag5N2WVLNPZ2/ByHr+I/T1pkAt7UVWZtncWH2bxPyUfr0rIuvP3bmcnlyra2dklsBtlP3PifvirOlvtflHeAzqd0XdeoG+3mN6rMR2vmPwoqjyW5+u30qKc7xj8Gb/Kp/artvZPtKC5A86e2+z7ppYckDxP2qpggLMFG5JAHvXS8owXcxLGDew3PmdzSNJjsXzaUf6h+lR5Mxn5yS+7OKt3LDlwAkEAeZ+gq9d2zl0AneSAOEk59Bwrpta8Rh0kUq6hlPI/1sfOubYbM5kNxI+ra3iJHuDxp6y7Fy6QZQrggEGIE39eVLXrBxmCFfMHy/uk95s5TA7xBB9/I0vZ32XaMF4bsg4rxK+n4h9fWluurxvcA2I9eNKvanIdjPEOFy6j6sP1Hv1prs7apUrsn9eB+h+/rWL2lskJBdYHin6j6j0pSpi7GdpGwctmJMLnxr0PAOPMc+o9BS7RWgBIMikDayhQUmur5u7T/AM8JpQAAG+7A8PX2+tVFefs7xCYg9xMxYxreNSdit9x7bbdD5U54Xs+iTF73UbqvQ+fUDlSa42U++5vg6nJMesDAHACSefE06b/VSFjjUfJ8l0IZJBd7Ehem3T8VbuyKkQ7/AIj+Sir2qPMIO6bvEexJ3Unjc/UeVMHmU2QQ62mUpCgdAYMGeumlW2mkqMTHKrqiq98zAiEltybW6GveWY/vQbixFvrVxN8wpxLaVSVCR4eOldllYSVEYGKm0VmsVbqKtWMm0Ru9idKs1hxNhewrnHZft3iZ8XHHIEMcpI0qLFNiQQedrb39dq6YRVJ/3ew2HEs0MKpIUfxC+11Pwgmy+1q8IMiKgdQ4pSSlUAa9a5pm+fRYjHmXEK0mHjJVEW26rwJuQCGPiPXYcK6HlnbPAygBZlj4AK40W8gT4fka5dknZPEYqDvodDAMUKlrNcAHa4sdj1rzFlRw0qnHYeUQi+oKLXuCBZrheNjx5VCFqGY1pW1cPoO8U4UZkz8xoK7mNLryZSPIgg/nS52qxSYHBP3YsznQnXU99/PStz/lpPwWCwbb4LMWwzE/BJdQT0v4Qf8A1VWdsMTigywYqZZe7GtWW1rMOZCi5sOnPib16oj90Z0nx61dcuiGyY8CCCPv7Uuis1KxOWTxi7wyqOrIwHzItXnL8IZZUjH3jY+Q4sfYAmqyiEglXClQQoqCQMnh400djcrsO/YbtcJ5DgW9+Hp600ViNAoAAsAAAOgGwHyrNYO7uVXDpcP9Ct5aWybdoNp8+p41XZ/mP8PCXHxHwr6nn7caQMNBJPKFHidze5+pNNfbpD3UZ5Bzf3H/ABVR2MmCz2P3gVHrdT+hpnZ/p2pcSM59vtrWmsYas1vIEqz7fk0y5X2ehhAJAd/xMPyHKp+Y7Qy22PdyWttbwnhUitGNF43H9x/9ppSXVuLBWZyKTKcW4sKWZMikLJMVI2JiBkcgunFz1HnXQ2UHiAfaucdmxfFRf4hXSKv7VgOJjl9TTPbKQHUgDh9TWgYKO9+7jv10r+1b6KKWFROtKKxWaKK8opA7UZX3Et1H8t7lf7p5r+o8j5VTV0nPcD30LJbxDxL/AIhw+YuPeuag1stl3RfY72qcH6H85Vi9q2gt3+7orI6cx9fOpeV49sPNHMvGNg1uo5j3Fx712xM4DgGFGe4BB5WIuK4QWrqX2fYqWbCiMSBRCxQ9bHxL7WNv8tXnVPBMNE+QST5bxAHiZr3ZTiQsoV45nhrpnSr7HSThdTMqcPCDvxqrjiZzsCT5b/OmCLKYwbtdz1Y1LYhVJFgACeg2FL3NjOXK995ZA5TvnxmAkHyNP03QbEIGfCP59ap8ogDd5G42BG3Q7irbC4VYxZRa9QchTwtJe5c8Qen/ADerSr+yrdKbdCynvQYJ1gkkD0qK5WSsice0xRRRRTSq1FZIrXNMqAsxCgczUPFZivcvJGwaw2t14C/uRXCnUomToJ6wOldpQoxHhSx2Hy58JicTAWXuiQ0Yvcm3PbhZSoIPMU7mk3JsxihBZlZpGvc2HD1J58TUmbtSx+CMD1JP5WpWztVgNBTihJnAkkDgD151ZGzFtncaBgcTA9OnKpuZdk8HPfXAoJ+8ngPzW1/euSS4ILjGhg4LKVTWRuVb7x2Friuq5T2gB1d8wG402B878L+Vcoy+a+K194kd2Ztbi6C+o+Ic73t6kVZRcs3ACkH7jx5Un2na9ipIUmCTqBrpofOr/tbmEqqySCeJpvFo/iEliYartYfEovwAIG1Quw+HvLI/4FAHqx/ZT8619q21lHOJglIAULCukBSWYta3Xn51a9hk/ku3WS3yVf3NUNtOlNsvrA9TRZJLt+ne0En0H3piZwOJA9SKFcHgQfQioeEy+KfMFSaNZF/hmazC4uJEAPrYn51g4GKHHzpFGqL3cJ0qLC5LXpB/ix8F8XveUdYp8LxXb9lAiYmTOk8orGbYdJomjLKL8DcbEcK57iMLJDJpYFXUjff2INOjZVA2WYqcxIZVlls5A1C0oHH51ZdncphnxeL76JJNK4fTqF7XQ3t8h8qcWmziypLYXIUkq000+c1PZf8AIHWAU7gIJGCTx3unJOlUOX9rBa06G/4lHH1F/wAqsznuHfwq/ibwgFWG52HKjF4jBpJMrZancwuY3lRxqFrXbRYG1iDsTWvtH2Uiw4TF4ckwhkZ1vqspIsyE7keR61w7sVlQUps5TqAdDr1rxO1bda5caKRzSqfOFJGOoPDFKXZtguJRmIAXck8rKa6DFi42+F0Pow/ekHIMt7/FRwDg7+K34BufoD8xXQTkuCxaYuKGCJJImMauqi4YKCGHQa9S/wCU10vZHxgDhVHDSau7e2lu3ZbQASAOPHKo0M4Ir0TXjvl/EvzFI+D7QyKGje7qysu/xKTccefvTzleV4BMLhGngj1zrEoJS5Z2QHc22vvuaoWuwlOlQUuI6TP2qneurt9wgAhad4GeGI8816DAi4It1rx3y/iX5iqXNoTh3xODj2MjJ3A6CeykAdFIamnLsjy12khSGJng0rJdN7kbEkizE2PDnepGf+PqWpaVLjdMDGuJmqZ2iTG6kTxknBkiNOk1EVgdwQfSua55h+7nkUcAxI9G8Q+hp27PIBEwAsBJKAB0DsBSz20S2Jv+JAf9y/pXOyx2F6tiZ1E+FVNrntbND0Zke4q27NTsMG8Qwkzs2sgog0Sa1IGtiL2F+X4Vtzrf9kuKtPNF+KNX/wBDW/6xXnswIZ4FDyzqYyEdf4hY0VN7MFuLoBt7GqTshIFxf9oYwVYa1uTa17bWJvYVqHHOzAXyHMD+PWlbYlxmD09egFdTxHaBI5WjZGsptqFjyHKpAzXDyqVMi2IsQ23HlvakzFkFyQ5cfiN7n51prPf5t5KyCARJx05SNa2H+MbKRBIP5wNMeDcYfEaFcNFJa24Nidhfzvt6VfPi1EgjbYsLqeTcbgeY2+dc/Q7i3WrzPcDO05IVmBtpI4Dyv93e9TWW0FpZUW0SAoQBJgGZHOMY6mo7m0SXE76oJBknEkaeenpTbeiqL+Cxf/5R86Kb/GL/APkr2+9LewT/ALp9/tUvPsC00VlO4OoDrYHaqPC4JhhJmvu2nw/h0NvfofKm6vDRgggjZr387i35UP2Dbrhc47pT6gifc+tdNXS20bg0kH0z84pBjwMrKGVGK9QL8NuVR2Ug2IINNGWxyYebudJaNySG6bcf0I9KvcRh0cWdQw8xekjWxg63IUUqGCCMT0I4etMnNoltegKTkQYx58edJ2RxSNr0RxvbTfWAbcbWufX5Cue5FqGKjCojvcgK/wAF9LC7eS/F/lrtuBy+OHVoFtVri9+F+HzriOZFoMXLoJVo5XKnpZzY/KmtraG2bSFHPHlrOMVnts3AdWhYGAfPQa8OFXHbM4ohBN3TRxgWeIDSSxcb7AjcEW4cOZqd2IP8hv8AzG/2pS7jYcZOhxEqSMiKBrK6VCg2AHC4ueQPWrnsJLtKnQqR73B/IfOqe2klVso8iDmodmuTfA5yDE+HypmyX/7kvnhn/wD6pWjOsSkWYymRlQPFDpLGwNiwNjztRjMIXZHRzHLGSUcAG1xYgg/Ep6VtkzTGMAJIcJNbgTrHvpIax9DVS1u7V2w+FdXunT3nFNHmnkPlxKZzI48IzGagof8A5LiW+68kjKeoaYAEetWvY3/6vG/4cN/saoGLjnxJX+JdRGhDCGMEKSPh1sd2t04ViBsVBPNLB3JEvdg95ruNC2+75k/SrY2na/EohfdSkieuPtUAtXgneKTqMccBUmOGTVdjcwRHx0d9UjzSBIxuzFlVRYdL/lTNnS/w+VCKTdzEkIHV2AUAdbG59qhrmeOuSI8GrH7wWQn9zUWXDSu3fTy97KoPdgjTHGT+FRf/AFG5rz/I2Vt2jja95SzMfLhoK9+GfcAQUwAInSBMniZPKPatP2cYDu/4jEtpGj+UpY2UGwLEnkPgF/WpvYrLHw07FsTh5BKpDCOQlmYMXDWI3O7A25UvQYmXuRgpe5SBWBd9Q1SePW2+rcsfIbVqzTMsLGUbDKolR0dWVFA8J3ViCLgi/CrQv2m1NtJBVzImBPP3qc2F5dLLvZne1jjngOGBgZ6Vr7dZZ3ONksLLL/MX3J1D/VqPuKu+1Kscty/QbP4CvqsLMPyqhzjPZsxeJWjTUpOkoDezWve7EW2B9qYEixLLhY5O47vDFSCpbUdKFN7ix2PlXj96wzvneEkSB1FdXdvdKabYdQobsjP+pUk+3eHgBV7iMPHiGwmYmwSKN5G/0XUf5WLGq37MJGaTFu/xOYXP+cSP/wBVQv4XFDDPg0aIQMWsTr1hWfUV/DwuPepODGJw80z4cQFZe72k13HdppFtPqfpXv8Al7UuJ74iCT44j61S+FeCgsoODnqYInwwPWvGQ/2bf+bN/valntwf/iFH/wCtf9701ZRhXjj0vp1Fmc6b28TFtr786S+1kurEv/d0r8gL/UmkliQ5tFxxOR3j64FdbS/T2ehCte77Zqw7MYnBxoRi401MxYNJEz+GyEBDyv8AzPcryFePs8jDY+MEAjS5II2+A8qtlOJTL+9/jX093cxmIMuk2VUD/cNmUb+fSqLsbjXgxHfRwPPpUgql7gNYatgelvetTGUg/L+6T/sW3PDOmfaa6njez6ySF9WlSB4VA5f10rdh8ggTiuo9WN/pwqiT7RsMDaVJYT/fX9jf6Va4TthgZPhxMYvyclD/AOoCuU2dtvlYQJOefzpyNoFQ3A5jlIH81C0LPi+7VQqQWLAWHO9yB1I28gaaa5xmjrhM0hxMTho8UdL2a4v4Ubcct0YehrpNd27Ia3jMkmTw8MdBFeG5L3dIjdxGvWfPWsViiirFeUUVmqnEZxpcrpuAbE3387VXubtm3AU6YBMVIhtSzCaxL48SBfZN/oD+ZFTZcfGvFh6Df8qpM3W0pPJgD9B+1RYYGb4VJ9P3rNK2q9bvOtoblRWTOT4QByEVeFulaUqJgQP596u/+1C39nGzeZ/4rlPb7COmLdnGkyhXsPTSfqt/euqrDOwALBB5cfp+9KX2j5ERAs4Ys0bWa/4X2+jafmaasm5WreXvEdQlAHgnKj5mle0W0KYO7EjOJJ9cDSoEuaTYrDSSph5GZk7uR2m/lqLDWY4yR4iBc2G3U1QdnJWgxQVwV1XjYHlexX6hd+hqy7JNiHidEeJIl1XkYanXWt2EaDdibXG21jY8RVDnmWnDTNFcm2nSTsdJAK6hxVrWuOVqtXLQeaKTxEUrLq09ncCcfP8AnnXSaKgZHmHfwq/3h8fkw4/Pj71Pr5662ptZQrUYratuJcSFp0OaKwxtuazVP2rxBTDNbixC+xG9DSC4sIHHFTNtlxaUDiYqkzntUxJWDwgfe5n06CquHC4nE7gO4/Exa31Nq1ZFhRNOit8JJv6C5t9K6UiBQAAABsAOVqcvvN2kJbSJ6/fWndy83YAIaQN7WT9fwUgYPs67sQJYdQ4rquRbY3AHWrTDdjPxyeyr+p/atuRLbG4jy7z6yA00VDd3jza91J4A6cxNQXd/cIVuBWIB05ietQ8uyyKAWjUC/Encn1NTKKKVKUVGVGTSlSioyoyaKKKK5ryvE8wRWduCgsfQC9I3ZnBPisWD3aSW1SujtZWF9xex5te1t7cqtu2mY2UQKd2szeSjgPc7+3nVDl+QzyRGeO1lvYarO1uJQc7b73HA9K1uwrYobLpH7vkPuay+17jtLhLaRO5kxz/jFW/bXD4eEhMONOtrsqS6ksv404o4J2HDjby3dichxUsbz4fE9wdWj4L67AG5N+RNuB50q4vGyTEGR2kIGkFjc2uSBfnxNdfyR48HgYlBDEDcKeLt4m9NyfYU8LjYJUowAJ5UvYSl54qiAPL5VWSQ5wgsww+JHRgtz8wgpCzXIcZrd3wki6mZrKupVuSbDTcADhXbMDjUlXUh9RzB6GovaLNRhYHm0lyo2UG1ySB8he58gamO4tO9OOdWX7RDie8owM6z864hkuEZsTDHpIYyILWsfiB39Bc+1NWf9tMbHjZFRrLGxURaR4gNhfbUS2xFjzFvO/7HZPNLO2YYsEO1+7Qi2kEW1WO6jTsB5knc04vgomcSGNC44OVGoehtcUJQYxioWLRYa7qimTPlp+D1o79vwGipFFTRTLdPOioM2Vxs2og35i+xqbRUTrLbohxII612lRToag5rg+8W6/EvDz8qxluO1+BhZlG/Tp7VPpf7Rn+bAL2uxuRt95Rx9CfnVG5R8O58SgxMBQ4K4DwI58hFdF2EbqhPLpTCTS7iM5hmMkEg/kupXV1uCD7dDUbtDnWu8UZ8P3mHPyHl+dL9UNobYLboQxmNTz6eHM+lV1uZgUkyiTDTHQ5V0JCut1JB2BHMXHLzpkznA4V4UOHZ5MRKQyC5eRhb+YZeS78AdwQdyDZZueZM+LhaZCDJAAugDdkG/LiRuR/m6ilTJ80lhusUixd4UBksLqAfxcQu9z6UwtnO0aCjoaUqSGVFCh3VafxwnhWcizU4eTVxRtnHlyI8x+4510SKUMoZSCpFwRzFKfaHLxID/DQu4hLCfEce9eylmHjNxsxsBtx51X5BnrYc6Wu0RO45r5j9RzpXtXZvbfqN/uHuPuOFMtn33wiuxdPcOh5Hj4jgYnPs/wBQc5wXfwvHwJ3U9CNxUrDYhJFDowZTzH5eR8q2VlAVNrnQitU25BC0nqDXLV7yGQGxR0N9+R/WmzAdroyLSKVPVdx8r3/OrrHZZFMP5iA+fMe9VEvY+I/Czr8jTVV1bXAHagg/nGnK7y1uQO3SQeY/J9RXnJ5lGLxLlgFI2J2+IqRxplpSbJy8mJhVhcCGxPOyge3Co2S5pJhpe4mvpvpIP3b7Ag9K4etg/wB5tUkAY6QKidtu2lSDKgE93jG6nNO1FFFKqV0VDzXMVgjLtx4KvNj09Op5VjNs1jw63c3Y/Cg4t+w86RJ55cZOo21OdKrewUH8hzJprs3ZqrhQUrCPn0H1OlKto7STbjcRlZ0HLqftWjWZpdUjW1Mut7XCgkAk9AB+QpkzyWTBRmCKUd1IXITUkjKulV1hwPD3l32sOfmalwP/ANmxMkihhKNSyoNSykCxhmRt1AuehHzFJsEDSyBI0Gp2sqjYbnh5AfkK2cBCYH9dKy6pbEarPqPvM1edismknl1oqssNmIbgW+6vnwvby86ZsawLmyBORUG9iOP/ALU3dm8mXCQLEpueLtb4mPE/oPICq2bssbkrKDf8S/qD+lLtqWTziUhsTzGMeEwfGDHSmDVuW0ADXU1SYHGNE2pDvzHIjoatM4zNJkjkXaRGO3Ta9x1F1G9aZ+zs68AG/wAJ/Q2qJlmDMkoS3O7eQHH9vek6Pi2R8OpJhZgA85GR8/c113hin+9YpZhz7vMRHZdK3I43JDWA25bhTTPWst7pu4Ci2ZAMe1WQoHSsUUUVYoorNYoooqHmuYCBNVrkmwHnYnf5GqHF4g4yFiFs8RBsDe6m97ee1/amTGYRJV0uLj+txUXL8sEJOhjpJuVIB5bb2v8A0aX3LD7rm6T+kRBHGefrFcqSSelJeFwryHSilj5fvV3heyzH+0cDyG5+Z2qwx2Qhm1xMY347cPpuKr8Nn7xYxMDMup3XUJQ3UMQLWF9lIvfjS602ShC924STyM90+QyD4+tRQlH7vCrvLspjguVvcixJP6cPpXMPtGymGCcGJgDKGZoh93+8Oitvt5G23B/7W9o0wUV9mla4jTqep6KOfypDy7MUgjOLLjE4/EkrGvxd3vpNx14C3oBtc067NtCdxAgdPznUF2pCv0/OeXlzOgFVeTdoJYY+4XQAWOl2vaPXZWYqNm23uRcb24kVZZz2agEJlw72EaayHa+uMHQJAbeBpGDaVJ3A2tuB7xv2f4lYFlBDy7tJELbX3shGzEcx8vNZwuOeOyG5RZEkaJtgzIeDDiOlv2rkyBC/KqRKkDceTiMdPz18axgcfLA2pGKnmDwI8wePrTZl3ayNtpR3bddyp/UfX1rxi81gx86GRSEjSZiGYK8jNpCRIdRHG1rW57C5qJj+zkKfxjCYhcP3arqt4nZQSmoCzW8Q2AN7e9K62czcZWPMYNWrd+4t/wDpUCnkdNJ04etNsEyuLo2odVII+le65uuT4hWi/lsplZVja4Fy1rDUD4TuNjbastmuJiZkM0gZSykFg26mxG9wdweFI3NgK1Qv1B+n2FM0beAH6rZHh/MGnPBJbFTnqsP5N+1LvbZR36W4lVv/AKmtVcmd4i5YSkFgATZd7Xty86zhsHNi5G03dgpYseQXxWuRYHbYVKxs5xt4KkHEQJ4ACfCtLs/abebxQIQlIAJjvK3R3U8zzjHWnqfHxQqO8kVTYbE78Og3PypezPtde6wLb++36L+/yqH2e7OrNOsbyEBou9ugud9I0kW4gk39Km5X2dhBxEWLbu5YyACdlCkbSDxLq35XO1tr8LdvsNpB3l949cD0FZF3aV48IQAgGeOeevXwqjweAmxUqi5LS6tLOSA5UEkKx2Y8gPThV1muHjwsDwEH+Z3c0EoUBmtsY5Qd003b08+BjY/tN3mGji7sCRNFpAANPdnwlPvAkBb8BtsN6qbS4iRm8UkjbseJ22ux5AfIU3JSlOPwRSsKQnCO8pUZ8eEc/D1r1mGYTYqQNIS7myqAAOfAKBa5Jv5k0/8AZfs4uFF8Qv8AMkA8QP8AZjjpHn1/bepnY7s3BhY1xEjq0jDZzsqX20rfnyJ4+lN80SuCrC4NcOsF5ruqEnnkEciOR6ZFMbO2LS+0dEq9x1nnVbDiWhIWQ6kPwvVqpuLjhVBmGGeJSoN4yb+nka1ZfmJjNjuvTp6UqY2n8I98O+CE41zu9J1UnkdRx6OFW/aJ30RPz8uB6VKzCOSdykculFFnG43ufmOVr1Oy3LkgWy8TxY8T+w8qj5KNTSScmO3zJ/UVaUysEpdT8Sod5RMHOkkCBwkRpVV1sIXA6fLPvUCPJ4Vk7wL4r3G5sD1AqwrFFXkNIbncAE5wIqOiiiiu6KKKKKKKKKKKKKKRvtGwMiNDj4h4oCA/+EG4J8gSwPk/lTzXK+1nbTFRYuWNSqxxnT3bIpDjSCdZIvuDyI2IrlZAGaq3i0Jb7/Hlz1B8qUM4zOTEytLKbs3LkByVR0H79a6X2B7IdwBiJ1/nEeFT/wCGD1/vkfLh1qFjewTXTE4JhE3hcRPuENr2UkHh0Ye4qfl2Y5nHPGuKSMQk2ZiYgeB3Fnve9uVRDuneX68KqW1spDu86kkzggSPHn6jFOk0oVSx4AEn23pAz+LD40peMRykgNJfgPM/eHqOW1NXafEaYCObkL7cT+Vvekyk+19oOMuhpHKT6/YRWps7Ft9sqcE5xy/PtSzjuy866zGpmjQka0BI9QvH5Xqtjx0io8QbwMwZlIBBZTsTccevXga6t2W77V4P7O/ivw9vOrnN8kw06lpoUcgE6rWbh+IWP1q7ZLLzHamQc+Hl0pHfbKS26Usq+vqf7rmLds2eSBpIl0xSmQqjEajo0rYNfSBxsNvzrTFn6DCvCQQ7CUmyAh2di2pmL7EbD4SRbYi9X2I7EQGESK7oS2wuGH1F/rWJPswf7uJX/NGf0aumbnt/28gryVp8qhU1esq3sE5HA8uB8uFIRc+fXffnV/2c7SjCx6DEXs/eLZ9IJMZiZX8J1LY3A61Z5h9ncsSGQzoQLbBW5kDrWcF2B1TCN5zYoHuqdbbbtQkhpW4MHHvp8jUbq711wLWTIAGTPoNBpMARSjgsY8JYxnSWQxnrpbY2PI7ca1YjEM5u7sxAABYkkAcBvwArrWA+zzBpu4klP99rD5La/vS9g8r8WY5bbkJYfPTZlF/Qxj/V51OWlaGoFWjgASTrMDrE+8VHyL7PJpbPO3dId7CzOR/tX139KY8ThIsC6jDgDwkOhubg83PO/TyFWPYDMv4jAxG92T+W3qtrX9V0n3qZnmUiYal2kHA/i8j+hqC9ZWpg9h+7BHPHLr89Kc7MTbtqC+BGvj9KTSdrcunS/Sn7LMR3kSP1UX9eB+tIUiFSQRYjYg1e9n81Eccisfh8S+d9rD3t8zSLY1wGXlJWYBHhlP4af7RZLjYKckH54pgxeOjTZt732AvVImD71z3alU6ngP66Vv7M4P8All3AJdiRcX26+5vV+BTRdmraAQ48QEahIHeg81deQFLCsW6lIRk6Tw9KojmPdN3aqNK7eZ6mr0Go0mDjZtRUE+/5cDUirdmw+0VhxQKZ7ojQcqhdUhQG6M8aKKKKvVDRRRRRRRRRRRRRRRRRRRUPEZVBI4keGNnW1mZQSLcNyKmUUUEA616qsz3A99EQPiXxL59R71Y1qxU4jRnPBQT8qjebQ42pK9CDPhUjalJWFJ1nFJGY495QitsUFj5nmT57Cs5Plxne3BR8R/QeZqck0eMk0sndubkMpvew4MLb7c6lx5DMm0eIsp6XHvsayzdot53tv+1E8IBMRqDEcKdqfS032f7FdcjPKKv4IVRQqiwHAVpzR7RP6W+e1VcUL4UFixl1kaib7W6cdzfj5Ct2cYlWhBU31EfQE7/SnNxeJFu6kjdWlJ7uOIxHAjwmNKUpa/UTBkE6/PrUUsGSGMG5uSfIk/8AJpjpYydLyr5XP0NMTTKDYsAbX3I4DnUGxHC40p1QiSEjwSkDj411djdUE+J9TSf2lDrMwLMVazAEm3pbhxBqoBpq7UxB4klUggG1wbizefrb50sRJqIXqbfM2pLtRkoulJH/AKyPP+aWOYVTxkMRWBL3uRffz3H0tSp25c4TF4XHqCRvHIB94WNh6kF/9IpuxOPhh8Luq2UnfgAo4k8Bt1pd7R4zDY/BSrDMjMBrUXs2pPEBpNiL2I4c617aUpQG0n9sDzFdP5QUg94ZHiM1R/Zrm6nFYiMDQkv8xFJvpIJut/RvklP+Ox6Qi7sL2NluLtbko58q4RkeYHD4iKYfcYEgc1OzD3Uke9PuQ4WXM8WMdOpSCIgwqeZU3W3UA+ItzIAHDYSolMDX5dapWV1KQiJM+GNSelWWc4+KexRGEntuPOxrXhMrAs857tL8/ibyA4j1p2CjoKp+0GVvNpZCLrcWO3HmKT3OzFZfV31f6gboOdTnPlFahm9AAaT3U85kjw5VPwGJR7iO2lNIBHDhew9BapVQMmwJhiCm17km3n+dT6dMlZbSViDGRy6eVLXAkKISZFFFFFSVxRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRXiWMMCpFwQQR1Br3RQROtFVUXZ+BTfST6sdv396tI4woAAsBwA5VmiommG2hCEgeArtbi1/uJPjWHUEWIuDyqgzDCRK1g+k8wQSB70wVU43KS7lgwAPG9Ltr26nWh2bYWqeOCB0Mj51LbLCVZUQK0wZXKN1dRccQTw+VSYsmTfvCXJ4+/wBb1YQx6VCjkAPlXuu2Nk2rYHdmOBJIB44OPavF3C1SJ9qWMTkk6BlifVG33TYHrz29xaoUGR4jUCE0kEG5K7efE060mZbgsSJuDK++pyDbzN+DeXtVG9sGW3G91KyCYhJwPCQY9RxqmpAkYNXOAyBV1NNaVmBB1bixFiN/iuNt6q8b9neCkNwrx+SNt7Bgbe1NUMelQLk25k3J9TXunbLDbSN1KY+/jxr1TSFCFAGuV9osJgsskRFw/wDESEa7zSHSBcgeECzEkHiNrV0Dszmy4rDpMq6Abgr+EqSpA6jbatXaDs1h8ZpMytqXYMpsbHcjzFT8swEeHjWKNdKKLAfUknmSbm9SJBBxpUTTS23DEBPAAVKooorqrNFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFZrFFFFFFejRRXY0Ne15ooorivKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK/9k=',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',

        {
          columns: [
            {
              text: `Bénéficiaire  :    ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },

            {
              text: `Code Bénéficiaire  :        ${this.beneficiaire?.code ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Merci de prendre en charge le bénéficiaire à jour identifié dans la carte conformément à la convention signée avec votre structure sanitaire. `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Validité  :   Du  ${this.dateDebut ?? ''}  au  ${this.dateFin ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
      ],
    };

    pdfMake.createPdf(this.documentDefinitionn).open();
  }

  public downloadPdff(): void {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC', // Adjust the time zone as needed
    };

    const dateNaissance = this.beneficiaire?.dateNaissance
      ? new Date(this.beneficiaire.dateNaissance).toLocaleDateString('fr-FR', options)
      : '';
    this.documentDefinitionn = {
      pageSize: 'B6',
      //pageMargins: [20, 0, 20, 0],

      content: [
        {
          columns: [
            {
              text: 'Carte Bénéficiaire :',
              bold: true,
              fontSize: 10,
              alignment: 'center',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.photoContentType ?? 'null'};base64,${this.beneficiaire?.photo ?? 'null'}`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image:
                          //    `data:${this.beneficiaire?.photoContentType ?? 'null'};base64,${this.beneficiaire?.photo  ?? 'null'}`,
                          `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        //'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',
        {
          columns: [
            {
              text: `Nom & Prénom  :                          ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Code Bénéficiaire  :                      ${this.beneficiaire?.code ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          /*columns: [
            {
              text: `Date et Lieu de Naissance  :       ${this.beneficiaire?.dateNaissance as string} à  ${
                this.beneficiaire?.lieuNaissance ?? ''
              } `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],*/
          columns: [
            {
              text: `Date et Lieu de Naissance  :       ${dateNaissance} à  ${this.beneficiaire?.lieuNaissance ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Adresse :                                          ${this.beneficiaire?.adresse ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Téléphone :                                      ${this.beneficiaire?.telephone ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Lien avec l'adherent :                      ${this.beneficiaire?.relation?.libelle ?? ''} ${
                this.beneficiaire?.autreRelation ?? ''
              }`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          text: `${this.enceinte() ?? ''}`,
          fontSize: 10,
          alignment: 'left',
        },
        '\n',
        {
          text: `Signature et cachet : `,
          bold: false,
          fontSize: 10,
          alignment: 'right',
        },
        '\n',
        {
          image: `data:${this.structure?.signatureContentType ?? 'null'};base64,${this.structure?.signature ?? 'null'}`,
          width: 80,
          height: 40,
          alignment: 'right',
        },
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        {
          text: `Coupon de garantie  : `,
          bold: false,
          fontSize: 12,
          alignment: 'center',
        },
        '\n',
        {
          columns: [
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        //  'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',

        {
          columns: [
            {
              text: `Bénéficiaire  :    ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },

            {
              text: `Code Bénéficiaire  :        ${this.beneficiaire?.code ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Merci de prendre en charge le bénéficiaire à jour identifié dans la carte conformément à la convention signée avec votre structure sanitaire. `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Validité  :   Du  ${this.dateDebut ?? ''}  au  ${this.dateFin ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
      ],
    };

    pdfMake.createPdf(this.documentDefinitionn).open();
  }

  // si on a carte sans signature et logo tb!=null

  public downloadPdffLogosansSign(): void {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC', // Adjust the time zone as needed
    };

    const dateNaissance = this.beneficiaire?.dateNaissance
      ? new Date(this.beneficiaire.dateNaissance).toLocaleDateString('fr-FR', options)
      : '';

    this.documentDefinitionn = {
      pageSize: 'B6',
      //pageMargins: [20, 0, 20, 0],

      content: [
        {
          columns: [
            {
              text: 'Carte Bénéficiaire :',
              bold: true,
              fontSize: 10,
              alignment: 'center',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.photoContentType ?? 'null'};base64,${this.beneficiaire?.photo ?? 'null'}`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        // 'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',
        {
          columns: [
            {
              text: `Nom & Prénom  :                          ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Code Bénéficiaire  :                      ${this.beneficiaire?.code ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          /* columns: [
            {
              text: `Date et Lieu de Naissance  :       ${this.beneficiaire?.dateNaissance as string} à  ${
                this.beneficiaire?.lieuNaissance ?? ''
              } `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ], */

          columns: [
            {
              text: `Date et Lieu de Naissance  :       ${dateNaissance} à  ${this.beneficiaire?.lieuNaissance ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Adresse:                                          ${this.beneficiaire?.adresse ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Téléphone :                                      ${this.beneficiaire?.telephone ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Lien avec l'adherent :                      ${this.beneficiaire?.relation?.libelle ?? ''} ${
                this.beneficiaire?.autreRelation ?? ''
              }`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          text: `${this.enceinte() ?? ''}`,
          fontSize: 10,
          alignment: 'left',
        },
        '\n',
        {
          text: `Signature et cachet : `,
          bold: false,
          fontSize: 10,
          alignment: 'right',
        },
        '\n',
        /*  {
          image: `data:${this.structure?.signatureContentType ?? 'null'};base64,${this.structure?.signature ?? 'null'}`,
          width: 80,
          height: 40,
          alignment: 'right',
        }, */
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        {
          text: `Coupon de garantie  : `,
          bold: false,
          fontSize: 12,
          alignment: 'center',
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.typeBeneficiaire?.photoContentType ?? ''};base64,${
                this.beneficiaire?.typeBeneficiaire?.photo ?? 0
              }`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        // 'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',

        {
          columns: [
            {
              text: `Bénéficiaire  :    ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },

            {
              text: `Code Bénéficiaire  :        ${this.beneficiaire?.code ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Merci de prendre en charge le bénéficiaire à jour identifié dans la carte conformément à la convention signée avec votre structure sanitaire. `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Validité  :   Du  ${this.dateDebut ?? ''}  au  ${this.dateFin ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
      ],
    };

    pdfMake.createPdf(this.documentDefinitionn).open();
  }

  ///////fin/////////////////

  //si on a carte sans signature et logo tb==null

  public downloadPdffsansSign(): void {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC', // Adjust the time zone as needed
    };

    const dateNaissance = this.beneficiaire?.dateNaissance
      ? new Date(this.beneficiaire.dateNaissance).toLocaleDateString('fr-FR', options)
      : '';

    this.documentDefinitionn = {
      pageSize: 'B6',
      //pageMargins: [20, 0, 20, 0],

      content: [
        {
          columns: [
            {
              text: 'Carte Bénéficiaire :',
              bold: true,
              fontSize: 10,
              alignment: 'center',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              image: `data:${this.beneficiaire?.photoContentType ?? 'null'};base64,${this.beneficiaire?.photo ?? 'null'}`,
              width: 90,
              height: 50,
            },
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        // 'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',
        {
          columns: [
            {
              text: `Nom & Prénom  :                          ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Code Bénéficiaire  :                      ${this.beneficiaire?.code ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          /*columns: [
            {
              text: `Date et Lieu de Naissance  :       ${this.beneficiaire?.dateNaissance as string} à  ${
                this.beneficiaire?.lieuNaissance ?? ''
              } `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],*/
          columns: [
            {
              text: `Date et Lieu de Naissance  :       ${dateNaissance} à  ${this.beneficiaire?.lieuNaissance ?? ''} `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Adresse :                                          ${this.beneficiaire?.adresse ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Téléphone :                                      ${this.beneficiaire?.telephone ?? ''}`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Lien avec l'adherent :                      ${this.beneficiaire?.relation?.libelle ?? ''} ${
                this.beneficiaire?.autreRelation ?? ''
              }`,
              bold: false,
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          text: `${this.enceinte() ?? ''}`,
          fontSize: 10,
          alignment: 'left',
        },
        '\n',
        {
          text: `Signature et cachet : `,
          bold: false,
          fontSize: 10,
          alignment: 'right',
        },
        '\n',
        /*  {
          image: `data:${this.structure?.signatureContentType ?? 'null'};base64,${this.structure?.signature ?? 'null'}`,
          width: 80,
          height: 40,
          alignment: 'right',
        }, */
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        '\n',
        {
          text: `Coupon de garantie  : `,
          bold: false,
          fontSize: 12,
          alignment: 'center',
        },
        '\n',
        {
          columns: [
            [
              {
                stack: [
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        width: '*',
                        fontSize: 12,
                        alignment: 'right',
                      },
                      {
                        image: `data:${this.structure?.photoContentType ?? 'null'};base64,${this.structure?.photo ?? 'null'}`,
                        //  'data:image/jpg;base64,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',
                        width: 90,
                        height: 50,
                      },
                    ],
                  },
                  {
                    columns: [
                      {
                        text: '',
                        color: '#aaaaab',
                        bold: true,
                        fontSize: 12,
                        alignment: 'right',
                        width: '*',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
        '\n',
        '\n',

        {
          columns: [
            {
              text: `Bénéficiaire  :    ${this.beneficiaire?.prenom ?? ''} ${this.beneficiaire?.nom ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },

            {
              text: `Code Bénéficiaire  :        ${this.beneficiaire?.code ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Merci de prendre en charge le bénéficiaire à jour identifié dans la carte conformément à la convention signée avec votre structure sanitaire. `,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
        '\n',
        {
          columns: [
            {
              text: `Validité  :   Du  ${this.dateDebut ?? ''}  au  ${this.dateFin ?? ''}`,
              bold: false,
              color: '#333333',
              fontSize: 10,
              alignment: 'left',
            },
          ],
        },
      ],
    };

    pdfMake.createPdf(this.documentDefinitionn).open();
  }

  ///////////////////fin///////////////////////

  // pour l'impression des cartes des beneficiaires
  public downloadPdf(): void {
    const pdfTable = this.content.nativeElement;
    const html = htmlToPdfmake(pdfTable.innerHTML.fontsize(1));
    this.documentDefinition = {
      pageSize: 'B6',
      pageMargins: [15, 0, 200, 100],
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
