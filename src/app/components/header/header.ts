import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { IdiomaService } from '../../i18n/idioma.service';
import { Idioma } from '../../i18n/textos';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected idioma = inject(IdiomaService);
  protected t = this.idioma.t;

  // O nome de cada link vem do dicionário (t().nav[id]), por isso aqui só fica o id
  secoes = [
    { id: 'sobre', soDesktop: false },
    { id: 'tecnologias', soDesktop: true },
    { id: 'projetos', soDesktop: false },
    { id: 'contato', soDesktop: false },
  ] as const;

  // O nome por extenso aparece como dica ao passar o mouse
  opcoes: { id: Idioma; sigla: string; nome: string }[] = [
    { id: 'pt-BR', sigla: 'PT', nome: 'Português (Brasil)' },
    { id: 'en', sigla: 'EN', nome: 'English' },
  ];
  ativa = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) this.ativa.set(e.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const id of ['inicio', ...this.secoes.map((s) => s.id)]) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }

      // No fim da página, a última seção é curta e pode não cruzar o centro da tela
      const noFim = () => {
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
          this.ativa.set('contato');
        }
      };
      window.addEventListener('scroll', noFim, { passive: true });

      destroyRef.onDestroy(() => {
        observer.disconnect();
        window.removeEventListener('scroll', noFim);
      });
    });
  }
}