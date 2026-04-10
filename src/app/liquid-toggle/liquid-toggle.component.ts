import { Component } from '@angular/core';

@Component({
  selector: 'app-liquid-toggle',
  standalone: true,
  templateUrl: './liquid-toggle.component.html',
  styleUrls: ['./liquid-toggle.component.scss'],
})
export class LiquidToggleComponent {

  checked: boolean = false;

  toggle() {
    this.checked = !this.checked;
  }

}
