import { Component, OnInit, ViewEncapsulation, ViewChild } from '@angular/core';
import { IonSlides } from '@ionic/angular';

@Component({
  selector: 'app-sent-documents',
  templateUrl: './sent-documents.component.html',
  styleUrls: ['./sent-documents.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class SentDocumentsComponent implements OnInit {

  @ViewChild('mySlider')  slides: IonSlides;

  slideOpts = {
    initialSlide: 0,
    slidesPerView: 4,
    // breakpoints: {
    //   1024: {
    //       slidesPerView: 4, // these don't work
    //   },
    //   768: {
    //       slidesPerView: 3,
    //   }
    // }
  };

  constructor() { }

  ngOnInit() {}

  swipeNext(){
    this.slides.slideNext();
  }
  slidePrev(){
    this.slides.slidePrev();
  }

}
