# ScrovaWebStudio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Hosting

Cloudflare Workers serves the built site as static files, configured in `wrangler.jsonc`. The Cloudflare project uses these build settings:

| Setting | Value |
| --- | --- |
| Project name | `scrova-web-studio` (must match `name` in `wrangler.jsonc`) |
| Production branch | `Sujit-Dev` |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npx wrangler deploy` |

`npm run build:cloudflare` builds the site for the root of a domain. `npm run deploy` still publishes to GitHub Pages under `/website/`, until that site is retired.

## Editing the content

- Contact details, services and the site's public address are in `src/app/site.ts`.
- Testimonials, promises and common questions are in `src/app/pages/home/home.ts`.
- Every page is built as its own HTML file so search engines can read it. Page titles and descriptions are in `src/app/app.routes.ts`.

When the site moves to a new address, change `url` in `src/app/site.ts` and the addresses in `public/sitemap.xml` and `public/robots.txt`.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
