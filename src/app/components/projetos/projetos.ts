import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { IdiomaService } from '../../i18n/idioma.service';
import { Reveal } from '../../shared/reveal';

// Contexto e descrição de cada projeto ficam no dicionário (i18n/textos.ts), achados pelo slug
interface Projeto {
  slug: string;
  nome: string;
  tecnologias: string[];
  full: string;
  largura: number;
  altura: number;
  url: string;
}

@Component({
  imports: [Reveal],
  selector: 'app-projetos',
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class Projetos {
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');
  aberto = signal<Projeto | null>(null);
  protected t = inject(IdiomaService).t;

  projetos: Projeto[] = [
    {
      slug: 'shark-parts',
      nome: 'Shark Parts',
      tecnologias: ['React 19', 'TypeScript', 'TanStack Router', 'Tailwind CSS v4', 'Framer Motion', 'Vite'],
      full: 'images/projetos/shark-parts-full.webp',
      largura: 1280,
      altura: 3573,
      url: 'https://www.sharkpartsbr.com.br/',
    },
    {
      slug: 'freitasz',
      nome: 'Barbearia Freitasz',
      tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Google Calendar API'],
      full: 'images/projetos/freitasz-full.webp',
      largura: 1280,
      altura: 1616,
      url: 'https://barbeariafreitasz.vercel.app/',
    },
    {
      slug: 'coracao-animal',
      nome: 'Coração Animal',
      tecnologias: ['C#', 'ASP.NET Core', 'SQL Server', 'Swagger', 'Python', 'JavaScript'],
      full: 'images/projetos/coracao-animal-full.webp',
      largura: 793,
      altura: 1983,
      url: 'https://coracao-pkzqbhzfiqlry.azurewebsites.net/',
    },
    {
      slug: 'pietra-doces',
      nome: 'Pietrà Doces',
      tecnologias: ['TypeScript', 'TanStack Start', 'Vite'],
      full: 'images/projetos/pietra-doces-full.webp',
      largura: 1280,
      altura: 2376,
      url: 'https://pietra-sweet-dreams.vercel.app',
    },
  ];

  abrir(p: Projeto) {
    this.aberto.set(p);
    this.dialog().nativeElement.showModal();
  }

  fechar() {
    this.dialog().nativeElement.close();
  }

  aoFechar() {
    this.aberto.set(null);
  }

  aoClicarFora(ev: MouseEvent) {
    if (ev.target === this.dialog().nativeElement) this.fechar();
  }
}