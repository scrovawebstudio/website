import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { ContactInfo } from '../../contact-info/contact-info';
import { Copyright } from '../../copyright/copyright';
import { ScrollTop } from '../../scroll-top/scroll-top';
import { CodeCard } from '../code-card/code-card';

@Component({
  selector: 'app-aboutpage',
  imports: [CodeCard],
  templateUrl: './aboutpage.html',
  styleUrl: './aboutpage.scss',
})
export class Aboutpage {

}
