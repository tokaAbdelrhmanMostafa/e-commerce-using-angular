import { Component } from '@angular/core';
import { ProductsComponent } from "../products/products.component";
import { SliderComponent } from "../slider/slider.component";
import { MainLayoutComponent } from "../../layout/main-layout/main-layout.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-home',
  imports: [ProductsComponent, SliderComponent, MainLayoutComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
