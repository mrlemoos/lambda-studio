import {cva as $cva} from 'class-variance-authority';
import {clsx as $clsx} from 'clsx';
import {twMerge as $twMerge} from 'tw-merge';
import {cn, variants} from './css';

vi.mock('class-variance-authority', () => ({cva: vi.fn((args: unknown[]) => args)}));
vi.mock('clsx', () => ({clsx: vi.fn((args: unknown[]) => args.join(' ').trim())}));
vi.mock('tw-merge', () => ({twMerge: vi.fn((args: unknown[]) => args)}));

test('cn(...inputs) should call twMerge and clsx', () => {
  // Arrange
  const clsx = vi.mocked($clsx);
  const twMerge = vi.mocked($twMerge);

  // Act
  cn('bg-background', 'text-foreground');

  // Assert
  expect(clsx).toHaveBeenCalledWith(['bg-background', 'text-foreground']);
  expect(twMerge).toHaveBeenCalledWith('bg-background text-foreground');
});

test('cn(...inputs) should return a string', () => {
  // Arrange
  const args = ['bg-background', 'text-foreground'];

  // Act
  const result = cn(...args);

  // Assert
  expect(result).toBe('bg-background text-foreground');
});

test('variants(...args) should call cva', () => {
  // Arrange
  const cva = vi.mocked($cva);

  // Act
  variants('bg-background text-foreground');

  // Assert
  expect(cva).toHaveBeenCalledWith('bg-background text-foreground');
});
