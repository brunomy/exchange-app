import { Component } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'Home', url: '/app/home', icon: 'icon1' },
    { title: 'Enviar dinheiro', url: '/app/enviar-dinheiro', icon: 'icon2' },
    { title: 'Beneficiários', url: '/app/beneficiarios', icon: 'icon3' },
    { title: 'Meus documentos', url: '/app/meus-documentos', icon: 'icon4' },
    { title: 'Meus vouchers', url: '/app/meus-vouchers', icon: 'icon5' },
    { title: 'Convidar amigos', url: '/app/convidar-amigos', icon: 'icon6' },
    // { title: 'perfil', url: '/app/perfil', icon: 'icon6' },
  ];
  constructor(public global: GlobalService) {}
}
