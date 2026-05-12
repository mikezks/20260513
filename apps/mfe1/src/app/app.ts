import { Component } from '@angular/core';
import { ProductOverviewWidget } from "./components/dashboard/productoverviewwidget";

@Component({
  selector: 'app-root',
  imports: [
    ProductOverviewWidget,
  ],
  template: `
    <product-overview-widget />
  `
})
export class App {
}

export default App;
