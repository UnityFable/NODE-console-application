import fs from 'fs';
import { yarg } from './config/plugins/args.plugin.ts';

const { b: base, l: limit, s: show } = yarg;
let message = `
=============================
        Tabla del ${base}
=============================
`;

for (let i = 1; i <= limit; i++) {
  message = message + `${base} x ${i} = ${base * i}\n`;
}

const outputPath = 'outputs';

fs.mkdirSync(outputPath, { recursive: true })
fs.writeFileSync(`${outputPath}/tabla-${base}.txt`, message, { encoding: 'utf-8' });

if (show) {
  console.log(message);
} else {
  console.log('Tabla creada correctamente');
}