import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SendCashPageRoutingModule } from './send-cash-routing.module';

import { SendCashPage } from './send-cash.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SendCashPageRoutingModule
  ],
  declarations: [SendCashPage]
})
export class SendCashPageModule {}
