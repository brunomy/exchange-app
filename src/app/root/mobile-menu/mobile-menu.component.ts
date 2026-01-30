import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-mobile-menu',
  templateUrl: './mobile-menu.component.html',
  styleUrls: ['./mobile-menu.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class MobileMenuComponent implements OnInit {

  public more_open = false;

  @Input() active_page = '';

  constructor(public global: GlobalService) { }

  ngOnInit() {}

  ativar_menu(){
    this.global.menu_hide = false;
    this.more_open = false;
  }

  open_more(){
    this.global.menu_hide = true;
    this.more_open = true;
  }
  close_more(){
    this.global.menu_hide = false;
    this.more_open = false;
  }

}
