import { Component, OnInit, ViewEncapsulation, Input, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-dropdown-content',
  templateUrl: './dropdown-content.component.html',
  styleUrls: ['./dropdown-content.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class DropdownContentComponent implements OnInit {
  @Output() resposta = new EventEmitter();
  @Input() warning: Boolean;

  public aba = 1;

  constructor() { }

  ngOnInit() {}

  changeAba(i){
    this.aba = i;
  }

  fechar() {
    this.resposta.emit(false);
  }
}
