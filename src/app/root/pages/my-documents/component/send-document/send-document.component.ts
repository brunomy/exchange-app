import { Component, OnInit, Output, ViewEncapsulation, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-send-document',
  templateUrl: './send-document.component.html',
  styleUrls: ['./send-document.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class SendDocumentComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  public type_document = 0;

  public file_1 = "";
  public img_1 = "";
  public file_2 = "";
  public img_2 = "";
  public pais = 'br';

  constructor() { }

  ngOnInit() {}

  fechar() {
    this.resposta.emit(false);
  }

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
}
