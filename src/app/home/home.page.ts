import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';
import { LiquidToggleComponent } from '../liquid-toggle/liquid-toggle.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonContent, LiquidToggleComponent],
})
export class HomePage {
  constructor() {}
}