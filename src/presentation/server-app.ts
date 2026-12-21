import { CreateTable } from '../domain/use-cases/create-table.use-case.ts';
import { SaveFile } from '../domain/use-cases/save-file.use-case.ts';

interface RunOptions {
  base: number;
  limit: number;
  showTable: boolean;
  fileName: string;
  fileDestination: string;
}

export class ServerApp {
  static run({ base, limit, showTable, fileName, fileDestination }: RunOptions) {
    console.log('Server running...');
    const table = new CreateTable().execute({ base, limit });
    const saved = new SaveFile().execute({ fileContent: table, fileName, destination: fileDestination });

    (saved) ? console.log('File Created') : console.log('File not created');

    if (showTable) console.log(table);
  }
}