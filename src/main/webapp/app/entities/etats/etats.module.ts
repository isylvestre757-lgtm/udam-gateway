import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

import { EtatsComponent, JournalComptableComponent } from './';
import { etatsRoute } from './etats.route';
import { CompteResultatComponent } from './compte-resultat.component';
import { BilanActifComponent } from './bilan-actif.component';
import { BilanPassifComponent } from './bilan-passif.component';
import { BilanOuvertureComponent } from './bilan-ouverture.component';
import { BalanceGeneraleComponent } from './balance-generale.component';
import { SharedModule } from 'app/shared/shared.module';

const ENTITY_STATES = [...etatsRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  providers: [DatePipe],
  declarations: [
    EtatsComponent,
    JournalComptableComponent,
    CompteResultatComponent,
    BilanActifComponent,
    BilanPassifComponent,
    BilanOuvertureComponent,
    BalanceGeneraleComponent,
  ],
  entryComponents: [
    EtatsComponent,
    JournalComptableComponent,
    CompteResultatComponent,
    BilanActifComponent,
    BilanPassifComponent,
    BilanOuvertureComponent,
    BalanceGeneraleComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class EtatsModule {}
