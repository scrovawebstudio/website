import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceGuide } from '../service-guide/service-guide';
import { SERVICE_LIST } from '../../content';

@Component({
  selector: 'app-servicepage',
  imports: [RouterLink, ServiceGuide],
  templateUrl: './servicepage.html',
  styleUrl: './servicepage.scss',
})
export class Servicepage {
  protected readonly services = SERVICE_LIST;
}
