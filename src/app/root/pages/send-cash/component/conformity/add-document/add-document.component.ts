import { GlobalService } from 'src/global.service';
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-add-document',
  templateUrl: './add-document.component.html',
  styleUrls: ['./add-document.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AddDocumentComponent implements OnInit {

  @Input() title: string = '';
  @Input() id: Number;

  public type_document = 0;

  public file_1 = "";
  public img_1 = "";
  public file_2 = "";
  public img_2 = "";
  public pais = 'br';

  public open: Boolean = false;

  constructor(public global: GlobalService) { }

  ngOnInit() {}

  changeListener($event, i): void {
    let reader = new FileReader();

    if(i == 1){
      this.file_1 = $event.target.files[0];
      reader.onload = ($event:any) => { this.img_1 = $event.target.result; }
    }
    else{
      this.file_2 = $event.target.files[0];
      reader.onload = ($event:any) => { this.img_2 = $event.target.result; }
    }

    reader.readAsDataURL($event.target.files[0]);
  }

  close_modal(){
    this.open = false;
    this.global.menu_hide = false
    this.global.menu_mobile_hide = false;
  }

  open_modal(){
    this.open = true;
    this.global.menu_hide = true
    this.global.menu_mobile_hide = true;
  }
  enviar(){
    this.close_modal();
  }

}
