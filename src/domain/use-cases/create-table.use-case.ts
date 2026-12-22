export interface CreateTableUseCase {
  execute: (opts: CreateTableOptions) => string;
}

export interface CreateTableOptions {
  base: number;
  limit?: number;
}

export class CreateTable implements CreateTableUseCase {
  constructor(/** DI - Dependency Injection */) { }

  execute({ base, limit = 10 }: CreateTableOptions): string {
    let outputMessage = '';
    for (let i = 1; i <= limit; i++) {
      outputMessage = outputMessage + `${base} x ${i} = ${base * i}${i < limit ? '\n' : ''}`;
    }

    return outputMessage;
  }
}