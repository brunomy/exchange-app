import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-invite-content',
  templateUrl: './invite-content.component.html',
  styleUrls: ['./invite-content.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class InviteContentComponent implements OnInit {

  public copy_link = 'http://demoweb.fxcom.co.uk/#/rf/f/dmcarthur';

  constructor() { }

  ngOnInit() {}

}
