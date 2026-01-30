import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-root',
  templateUrl: './root.page.html',
  styleUrls: ['./root.page.scss'],
	encapsulation: ViewEncapsulation.None
})
export class RootPage implements OnInit {

  public page: string;

  public modal_open = false;

  constructor(
    private activatedRoute: ActivatedRoute, 
    public global: GlobalService, 
    private navCtrl: NavController
  ) { }

  

  ngOnInit() {
    this.page = this.activatedRoute.snapshot.paramMap.get('id');
    console.log(this.page);

    if(this.page != 'enviar-dinheiro'){
      this.global.lastpage = '/app/'+this.page;
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  open_modal(){
    this.modal_open = !this.modal_open;
  }





}
