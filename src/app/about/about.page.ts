import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonRouterLink,
  IonCard,
  IonCardTitle,
  IonButton,
  IonCardContent,
  IonCardHeader

} from '@ionic/angular/standalone';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [
    RouterModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonRouterLink,
    IonCard,
    IonCardTitle,
    IonButton,
    IonCardContent,
    IonCardHeader
  ],
})
export class AboutPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
