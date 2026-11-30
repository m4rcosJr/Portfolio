# Portfólio · Marcos Junior

Meu site pessoal, com os projetos que já coloquei no ar e um formulário para falar comigo.

**No ar:** https://m4rcosjr.github.io/Portfolio/

## O que tem no site

- Apresentação com foto e fundo animado
- Sobre mim e as tecnologias que uso
- Quatro projetos, cada um com um visualizador que mostra o site inteiro sem sair da página
- Formulário de contato que envia a mensagem direto para o meu e-mail
- Versão em português e em inglês, com troca no topo da página

## Feito com

- Angular 22, com componentes standalone e signals
- Tailwind CSS v4
- TypeScript
- EmailJS para o envio do formulário
- Vitest para os testes
- GitHub Actions + GitHub Pages para publicar

## Rodando na sua máquina

Precisa do Node 22 ou mais novo.

```bash
npm ci
npm start
```

O site abre em `http://localhost:4200`.

Outros comandos:

```bash
npm test          # roda os testes
npm run build     # gera a build em dist/portfolio/browser
```

## Onde fica cada coisa

```
src/app/
  components/     uma pasta por seção (header, hero, sobre, tecnologias, projetos, contato)
  i18n/           textos em português e inglês e o serviço que troca o idioma
  shared/         diretiva que anima as seções ao rolar a página
  emailjs.config.ts
public/images/    fotos, logo e capturas dos projetos
```

Todo texto do site está em `src/app/i18n/textos.ts`. Para mudar uma frase, é ali que se mexe, nos dois idiomas. Se uma chave faltar em um deles, a build acusa o erro.

## Publicação

A cada push na `main`, o workflow em `.github/workflows/deploy.yml` roda os testes, gera a build e publica no GitHub Pages. Se um teste falhar, o site no ar continua o mesmo.

Os arquivos `index.html`, `style.css` e a pasta `images/` na raiz são do site anterior, feito em HTML e CSS. Eles não entram na versão publicada.
