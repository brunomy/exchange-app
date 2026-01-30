import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-upload-modal',
  templateUrl: './upload-modal.component.html',
  styleUrls: ['./upload-modal.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class UploadModalComponent implements OnInit {

  constructor(public global: GlobalService) { }

  ngOnInit() {
    this.global.menu_hide = true;
    this.global.menu_mobile_hide = true;
  }
}
