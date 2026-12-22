import { afterEach, describe, expect, jest, test } from '@jest/globals';
// @ts-ignore
import fs from 'fs';
import { SaveFile } from './save-file.use-case';

describe('SaveFileUseCase', () => {
  afterEach(() => {
    const outputFolderExists = fs.existsSync('outputs');
    if (outputFolderExists) fs.rmSync('outputs', { recursive: true });

    const customOutputFolderExists = fs.existsSync('custom-outputs');
    if (customOutputFolderExists) fs.rmSync('custom-outputs', { recursive: true });
  });

  test('should save file with default values', () => {
    const saveFile = new SaveFile();
    const options = {
      fileContent: 'test content',
    };

    const result = saveFile.execute(options);

    const fileExists = fs.existsSync('outputs/table.txt');
    const fileContent = fs.readFileSync('outputs/table.txt', { encoding: 'utf-8' });

    expect(result).toBeTruthy();
    expect(fileExists).toBe(true);
    expect(fileContent).toBe(options.fileContent);
  });

  test('should save file with custom values', () => {
    const saveFile = new SaveFile();
    const options = {
      fileContent: 'custom content',
      destination: 'custom-outputs',
      fileName: 'custom-table-name',
    };

    const result = saveFile.execute(options);

    const fileExists = fs.existsSync(`${options.destination}/${options.fileName}.txt`);
    const fileContent = fs.readFileSync(`${options.destination}/${options.fileName}.txt`, { encoding: 'utf-8' });

    expect(result).toBeTruthy();
    expect(fileExists).toBe(true);
    expect(fileContent).toBe(options.fileContent);
  });

  test('should return false if directory could not be created', () => {
    const saveFile = new SaveFile();
    const spy = jest.spyOn(fs, 'mkdirSync').mockImplementation(
      () => { throw new Error('Custom error message') }
    );

    const result = saveFile.execute({fileContent: 'test-content'});

    expect(result).toBe(false);

    spy.mockRestore();
  });

  test('should return false if file could not be created', () => {
    const saveFile = new SaveFile();
    const spy = jest.spyOn(fs, 'mkdirSync').mockImplementation(
      () => { throw new Error('Custom error message') }
    );

    const result = saveFile.execute({fileContent: 'test-content'});
    
    expect(result).toBe(false);

    spy.mockRestore();
  });
});