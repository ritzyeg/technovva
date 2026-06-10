import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";/*import { Carousel } from "./carousel/carousel";
import { Accordion } from "./accordion/accordion";
import { Forms } from "./forms/forms";
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from "./about/about";
*/
import { Footer } from './footer/footer';
;

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet,Footer],  //Carousel, Accordion, Forms, Home, Contact, About,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ritzy');
}
//after forming components,navbar.html->routerlink then app.routes.ts path component ,app.html call navbar and routeroutlet then app.ts keep only needed