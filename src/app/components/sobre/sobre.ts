import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../i18n/idioma.service';

@Component({
  imports: [],
  selector: 'app-sobre',
  styleUrl: './sobre.css',
  templateUrl: './sobre.html',
})
export class Sobre {
  protected t = inject(IdiomaService).t;
}
