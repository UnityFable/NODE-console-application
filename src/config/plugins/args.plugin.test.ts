import { beforeEach, describe, expect, jest, test } from '@jest/globals';

const runCommand = async (args: string[]) => {
  // @ts-ignore
  process.argv = [...process.argv, ...args];
  const { yarg } = await import('./args.plugin');

  return yarg;
}

describe('args.plugin', () => {
  // @ts-ignore
  const originalArgv = process.argv;

  beforeEach(() => {
    // @ts-ignore

    process.argv = originalArgv;
    jest.resetModules();
  });

  test('should return default values', async () => {
    const yarg = await runCommand(['-b', '5']);

    expect(yarg).toStrictEqual(expect.objectContaining({
      b: 5,
      d: "outputs",
      l: 10,
      n: "multiplication-table",
      s: false,
    }));
  });

  test('should return config with custom values', async () => {
    const options = {
      '-b': 10,
      '-l': 20,
      '-s': true,
      '-d': 'custom-outputs',
      '-n': 'test-table',
    };
    const yarg = await runCommand(Object.entries(options).join().split(','));
    expect(yarg).toStrictEqual(expect.objectContaining({
      b: options['-b'],
      l: options['-l'],
      s: options['-s'],
      d: options['-d'],
      n: options['-n'],
    }));
  });
})