import { Component, HostListener, Input, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-money-input',
  templateUrl: './money-input.component.html',
  styleUrls: ['./money-input.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class MoneyInputComponent implements OnInit {

  @Input() flag;
  public select_open = false;

  constructor() { }

  ngOnInit() {}

  change_coin(coin){
    this.flag = coin;
    this.select_open = false;
  }
  open_select(){
    this.select_open = true;
  }



  private wasInside = false;
  
  @HostListener('click')
  clickInside() {
    this.wasInside = true;
  }
  
  @HostListener('document:click')
  clickout() {
    if (!this.wasInside) {
      this.select_open = false;
    }
    this.wasInside = false;
  }
}