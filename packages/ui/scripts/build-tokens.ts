import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderThemeCss, renderTokensCss } from '../src/tokens/css.js';

const styles = (file: string) => fileURLToPath(new URL(`../src/styles/${file}`, import.meta.url));

writeFileSync(styles('tokens.css'), renderTokensCss());
writeFileSync(styles('theme.css'), renderThemeCss());
process.stdout.write('Tokens gerados em src/styles/tokens.css e src/styles/theme.css\n');
