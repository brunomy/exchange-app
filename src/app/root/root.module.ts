import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RootPageRoutingModule } from './root-routing.module';

import { RootPage } from './root.page';



import { MessageFooterComponent } from './message-footer/message-footer.component';
import { MobileMenuComponent } from './mobile-menu/mobile-menu.component';

//HOME
import { HomePage } from './pages/home/home.page';
import { SendMoneyComponent } from './pages/home/component/send-money/send-money.component';
import { MoneyInputComponent } from './pages/home/component/send-money/money-input/money-input.component';
import { StatisticComponent } from './pages/home/component/statistic/statistic.component';
import { TransactionsFilterComponent } from './pages/home/component/transactions-filter/transactions-filter.component';
import { TransactionsListComponent } from './pages/home/component/transactions-list/transactions-list.component';
import { TransactionsItemComponent } from './pages/home/component/transactions-list/transactions-item/transactions-item.component';
import { DropdownContentComponent } from './pages/home/component/transactions-list/transactions-item/dropdown-content/dropdown-content.component';
import { PaginationComponent } from './pages/home/component/pagination/pagination.component';

//BENEFICIÁRIOS
import { BeneficiariesPage } from './pages/beneficiaries/beneficiaries.page';
import { BeneficiariesFilterComponent } from './pages/beneficiaries/component/beneficiaries-filter/beneficiaries-filter.component';
import { AddBeneficiariesComponent } from './pages/beneficiaries/component/add-beneficiaries/add-beneficiaries.component';
import { EditBeneficiariesComponent } from './pages/beneficiaries/component/edit-beneficiaries/edit-beneficiaries.component';
import { ItemBeneficiariesComponent } from './pages/beneficiaries/component/item-beneficiaries/item-beneficiaries.component';

//MEUS DOCUMENTOS
import { MyDocumentsPage } from './pages/my-documents/my-documents.page';
import { SentDocumentsComponent } from './pages/my-documents/component/sent-documents/sent-documents.component';
import { SendDocumentComponent } from './pages/my-documents/component/send-document/send-document.component';
import { UploadModalComponent } from './pages/my-documents/component/upload-modal/upload-modal.component';

//MEUS VOUCHERS
import { MyVouchersPage } from './pages/my-vouchers/my-vouchers.page';
import { ItemVoucherComponent } from './pages/my-vouchers/component/item-voucher/item-voucher.component';
import { AddVoucherComponent } from './pages/my-vouchers/component/add-voucher/add-voucher.component';

//PERFIL
import { ProfilePage } from './pages/profile/profile.page';
import { PersonalInfoComponent } from './pages/profile/component/personal-info/personal-info.component';
import { MyAddressComponent } from './pages/profile/component/my-address/my-address.component';
import { ChangePasswordComponent } from './pages/profile/component/change-password/change-password.component';
import { NotificationsComponent } from './pages/profile/component/notifications/notifications.component';

//CONVIDAR AMIGOS
import { InviteFriendsPage } from './pages/invite-friends/invite-friends.page';
import { InviteHeaderComponent } from './pages/invite-friends/component/invite-header/invite-header.component';
import { InviteContentComponent } from './pages/invite-friends/component/invite-content/invite-content.component';

//ENVIAR DINHEIRO
import { SendCashPage } from './pages/send-cash/send-cash.page';
import { PhasesComponent } from './pages/send-cash/component/phases/phases.component';
import { QuantityMethodComponent } from './pages/send-cash/component/quantity-method/quantity-method.component';
import { SummaryComponent } from './pages/send-cash/component/summary/summary.component';
import { ConformityComponent } from './pages/send-cash/component/conformity/conformity.component';
import { AddDocumentComponent } from './pages/send-cash/component/conformity/add-document/add-document.component';
import { BeneficiaryDetailsComponent } from './pages/send-cash/component/beneficiary-details/beneficiary-details.component';
import { BeneficiaryComponent } from './pages/send-cash/component/beneficiary-details/beneficiary/beneficiary.component';
import { TransferDetailsComponent } from './pages/send-cash/component/transfer-details/transfer-details.component';
import { TransferCompletedComponent } from './pages/send-cash/component/transfer-completed/transfer-completed.component';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RootPageRoutingModule
  ],
  declarations: [
    RootPage, 

    MessageFooterComponent,
    MobileMenuComponent,

    HomePage, 
    SendMoneyComponent,
    MoneyInputComponent,
    StatisticComponent,
    TransactionsFilterComponent,
    TransactionsListComponent,
    TransactionsItemComponent,
    DropdownContentComponent,
    PaginationComponent,

    BeneficiariesPage,
    BeneficiariesFilterComponent,
    AddBeneficiariesComponent,
    EditBeneficiariesComponent,
    ItemBeneficiariesComponent,

    MyDocumentsPage,
    SentDocumentsComponent,
    SendDocumentComponent,
    UploadModalComponent,

    MyVouchersPage,
    ItemVoucherComponent,
    AddVoucherComponent,

    ProfilePage,
    PersonalInfoComponent,
    MyAddressComponent,
    ChangePasswordComponent,
    NotificationsComponent,

    InviteFriendsPage,
    InviteHeaderComponent,
    InviteContentComponent,
    
    SendCashPage,
    PhasesComponent,
    QuantityMethodComponent,
    SummaryComponent,
    ConformityComponent,
    AddDocumentComponent,
    BeneficiaryDetailsComponent,
    BeneficiaryComponent,
    TransferDetailsComponent,
    TransferCompletedComponent
  ],
  entryComponents: [
    MessageFooterComponent,
    MobileMenuComponent,
    
    HomePage, 
    SendMoneyComponent,
    MoneyInputComponent,
    StatisticComponent,
    TransactionsFilterComponent,
    TransactionsListComponent,
    TransactionsItemComponent,
    DropdownContentComponent,
    PaginationComponent,

    BeneficiariesPage,
    BeneficiariesFilterComponent,
    AddBeneficiariesComponent,
    EditBeneficiariesComponent,
    ItemBeneficiariesComponent,

    MyDocumentsPage,
    SentDocumentsComponent,
    SendDocumentComponent,
    UploadModalComponent,

    MyVouchersPage,
    ItemVoucherComponent,
    AddVoucherComponent,

    ProfilePage,
    PersonalInfoComponent,
    MyAddressComponent,
    ChangePasswordComponent,
    NotificationsComponent,

    InviteFriendsPage,
    InviteHeaderComponent,
    InviteContentComponent,

    SendCashPage,
    PhasesComponent,
    QuantityMethodComponent,
    SummaryComponent,
    ConformityComponent,
    AddDocumentComponent,
    BeneficiaryDetailsComponent,
    BeneficiaryComponent,
    TransferDetailsComponent,
    TransferCompletedComponent
  ]
})
export class RootPageModule {}
