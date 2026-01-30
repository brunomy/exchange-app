import { Component, OnInit, ViewEncapsulation, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-conformity',
  templateUrl: './conformity.component.html',
  styleUrls: ['./conformity.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ConformityComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  constructor() { }

  ngOnInit() {}

  mudar_page(i) {
    this.resposta.emit(i);
  }

}
