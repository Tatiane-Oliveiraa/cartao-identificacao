import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonRouterLink,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonCardSubtitle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [RouterModule, IonHeader, IonToolbar, IonTitle, IonContent, IonRouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonCardSubtitle],
})
export class HomePage {
  constructor() {}
}
