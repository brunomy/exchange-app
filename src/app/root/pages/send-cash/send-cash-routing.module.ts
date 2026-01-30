import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SendCashPage } from './send-cash.page';

const routes: Routes = [
  {
    path: '',
    component: SendCashPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SendCashPageRoutingModule {}
