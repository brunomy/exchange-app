import { GlobalService } from 'src/global.service';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-my-documents',
  templateUrl: './my-documents.page.html',
  styleUrls: ['./my-documents.page.scss'],
  encapsulation: ViewEncapsulation.None
})
export class MyDocumentsPage implements OnInit {

  public modal_documento: Boolean = false;

  constructor(public global: GlobalService) { }

  ngOnInit() {}

  logScrolling(event) {
    if (event.detail.scrollTop){
      this.global.menu_hide = true;
    }
    else{
      this.global.menu_hide = false;
    }
  }

  abrir_modal(){
    this.modal_documento = true;
    this.global.menu_hide = true;
    this.global.menu_mobile_hide = true;
  }

  close_edit(resposta) {
    this.modal_documento = resposta;
    this.global.menu_hide = false;
    this.global.menu_mobile_hide = false;
  }
}
