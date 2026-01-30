import { Component, OnInit, ViewEncapsulation, ViewChild } from '@angular/core';
import { GlobalService } from 'src/global.service';
import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-send-cash',
  templateUrl: './send-cash.page.html',
  styleUrls: ['./send-cash.page.scss'],
  encapsulation: ViewEncapsulation.None
})
export class SendCashPage implements OnInit {
  @ViewChild(IonContent) pageTop: IonContent;

  public etapa: number = 1;
  public atual: number = 1;

  constructor(public global: GlobalService) { }

  ngOnInit() {
    this.global.menu = false;

    this.startTimer(300);
  }

  ngOnDestroy() {
    this.global.menu = true;
  }

  mudar_atual(i) {
    this.pageTop.scrollToTop(0)

    if(i == -1)
      this.atual--;
    else
      this.atual = i;

    if(this.atual > this.etapa)
      this.etapa = this.atual;
  }

  interval;
  public segundos: number = 0;
  public minutos: number = 0;

  startTimer(i) {
    var aux;
    this.interval = setInterval(() => {
      if(aux > 0) {
        aux--;
        this.showTimer(aux);
      } 
      else {
        console.log('Timer reset');
        aux = i;
        this.showTimer(aux);
      }
    },1000)
  }

  showTimer(i){
    this.minutos = Math.floor(i/60);
    this.segundos = Math.round(((i/60) - this.minutos)*60);
  }
}
