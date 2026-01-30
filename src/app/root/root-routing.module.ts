import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RootPage } from './root.page';

const routes: Routes = [
  {
    path: '',
    component: RootPage
  },
  {
    path: 'beneficiaries',
    loadChildren: () => import('./pages/beneficiaries/beneficiaries.module').then( m => m.BeneficiariesPageModule)
  },
  {
    path: 'my-documents',
    loadChildren: () => import('./pages/my-documents/my-documents.module').then( m => m.MyDocumentsPageModule)
  },
  {
    path: 'my-vouchers',
    loadChildren: () => import('./pages/my-vouchers/my-vouchers.module').then( m => m.MyVouchersPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'invite-friends',
    loadChildren: () => import('./pages/invite-friends/invite-friends.module').then( m => m.InviteFriendsPageModule)
  },
  {
    path: 'send-cash',
    loadChildren: () => import('./pages/send-cash/send-cash.module').then( m => m.SendCashPageModule)
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RootPageRoutingModule {}
