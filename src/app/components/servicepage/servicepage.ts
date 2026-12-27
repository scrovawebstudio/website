import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICE_LIST } from '../../content';

@Component({
  selector: 'app-servicepage',
  imports: [RouterLink],
  templateUrl: './servicepage.html',
  styleUrl: './servicepage.scss',
})
export class Servicepage {
  protected readonly services = SERVICE_LIST;
}
