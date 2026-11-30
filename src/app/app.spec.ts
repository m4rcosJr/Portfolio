import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { IdiomaService } from './i18n/idioma.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('troca os textos e o lang do html ao mudar o idioma', async () => {
    const fixture = TestBed.createComponent(App);
    const idioma = TestBed.inject(IdiomaService);
    const h1 = () => (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent;

    idioma.trocar('pt-BR');
    await fixture.whenStable();
    expect(h1()).toContain('Transformo problemas reais');
    expect(document.documentElement.lang).toBe('pt-BR');

    idioma.trocar('en');
    await fixture.whenStable();
    expect(h1()).toContain('I turn real problems');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('idioma')).toBe('en');
  });
});
