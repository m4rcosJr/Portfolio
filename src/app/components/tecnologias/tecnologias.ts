import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../i18n/idioma.service';

@Component({
  imports: [],
  selector: 'app-tecnologias',
  styleUrl: './tecnologias.css',
  templateUrl: './tecnologias.html',
})
export class Tecnologias {
  protected t = inject(IdiomaService).t;
}
