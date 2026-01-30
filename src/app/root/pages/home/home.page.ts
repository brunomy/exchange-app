import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
	encapsulation: ViewEncapsulation.None
})
export class HomePage implements OnInit {

  constructor(public global: GlobalService) { }

  ngOnInit() {
  }

  logScrolling(event) {
    if (event.detail.scrollTop){
      this.global.menu_hide = true;
    }
    else{
      this.global.menu_hide = false;
    }
  }
}
