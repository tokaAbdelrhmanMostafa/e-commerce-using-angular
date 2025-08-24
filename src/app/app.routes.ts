import { Routes } from '@angular/router';

import { MainLayoutComponent } from './feature/layout/main-layout/main-layout.component';
import { HomeComponent } from './feature/pages/home/home.component';
import { CartComponent } from './feature/pages/cart/cart.component';
import { CatogeryComponent } from './feature/pages/catogery/catogery.component';
import { NotfoundComponent } from './feature/pages/notfound/notfound.component';
import { BrandsComponent } from './feature/pages/brands/brands.component';
import { ProductsComponent } from './feature/pages/products/products.component';
import { RegisterComponent } from './feature/layout/auth-layout/register/register.component';
import { LoginComponent } from './feature/layout/auth-layout/login/login.component';
import { ProductDetailsComponent } from './feature/pages/product-details/product-details.component';
import { AllOrderComponent } from './feature/pages/all-order/all-order.component';
import { CheckoutComponent } from './feature/pages/checkout/checkout.component';
import { FooterComponent } from './feature/pages/footer/footer.component';

export const routes: Routes = [
  { path: "", component:HomeComponent, title: "home" },



  {
    path: "",
    component:MainLayoutComponent,
    children: [
    {path:"register", component: RegisterComponent, title: "Register"},
      {path:"login", component: LoginComponent, title: "login"},
      { path: "home", component: HomeComponent, title: "Home" },
      { path: "cart", component: CartComponent, title: "Cart"  },
      { path: "catogery", component: CatogeryComponent, title: "Catogery" },
      { path: "brand", component: BrandsComponent, title: "Brands" },
       { path: "footer", component: FooterComponent, title: "footer" },
      { path: "product", component: ProductsComponent, title: "Products" },
     { path: "productdetails/:id/:name", component: ProductDetailsComponent, title: "Product Details" },
      { path: "notfound", component: NotfoundComponent, title: "Not Found" },
  //  { path: "productDetails", component:ProductDetailComponent, title: "productDetails" },
   {path:'checkout/:cartId' , component:CheckoutComponent},
   {path:'allorders' , component:AllOrderComponent}
],
},
]
