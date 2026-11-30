import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../i18n/idioma.service';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-hero',
  imports: [Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected t = inject(IdiomaService).t;
}