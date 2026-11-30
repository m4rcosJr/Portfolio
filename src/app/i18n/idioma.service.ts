import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Idioma, TEXTOS } from './textos';

const CHAVE = 'idioma';

@Injectable({ providedIn: 'root' })
export class IdiomaService {
  private doc = inject(DOCUMENT);
  private title = inject(Title);
  private meta = inject(Meta);

  /** Idioma atual. Qualquer template que leia este signal se atualiza sozinho quando ele muda. */
  readonly atual = signal<Idioma>(this.inicial());

  /** Textos do idioma atual, prontos para o template: t().hero.titulo */
  readonly t = computed(() => TEXTOS[this.atual()]);

  constructor() {
    // Roda uma vez no início e de novo a cada troca de idioma.
    effect(() => {
      const idioma = this.atual();
      const t = this.t();

      // lang no <html> faz o leitor de tela pronunciar no idioma certo
      this.doc.documentElement.lang = idioma;
      this.title.setTitle(t.meta.titulo);
      this.meta.updateTag({ name: 'description', content: t.meta.descricao });

      try {
        localStorage.setItem(CHAVE, idioma);
      } catch {
        // Navegação anônima ou armazenamento bloqueado: só não lembra a escolha.
      }
    });
  }

  trocar(idioma: Idioma) {
    this.atual.set(idioma);
  }

  /** Primeiro a escolha salva; sem ela, o idioma do navegador; português como padrão. */
  private inicial(): Idioma {
    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo === 'pt-BR' || salvo === 'en') return salvo;
    } catch {}

    const nav = this.doc.defaultView?.navigator.language ?? 'pt-BR';
    return nav.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
  }
}
