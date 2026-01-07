import { countWords, findMax, isDivisible, sumArray } from "./functions";

describe('sumArray', () => {
  it('should return the sum with an array of positive numbers', () => {
    expect(sumArray([1, 2, 3, 4, 5])).toBe(15);
  });

  it('should return the sum with an array of negative numbers', () => {
    expect(sumArray([-1, -2, -3, -4, -5])).toBe(-15);
  });

  it('should return 0 with an empty array', () => {
    expect(sumArray([])).toBe(0);
  });

  it('should return the correct sum with an array that includes 0', () => {
    expect(sumArray([1, 0, -1, 5])).toBe(5);
  });
});

describe('countWords', () => {
  it('should count words with a normal text string', () => {
    expect(countWords('Hello world')).toBe(2);
    expect(countWords('Esta es una prueba')).toBe(4);
  });

  it('should count words correctly with spaces at the beginning and end', () => {
    expect(countWords('  Hello world  ')).toBe(2);
    expect(countWords('   Prueba con espacios   ')).toBe(3);
  });

  it('should return 0 with an empty string', () => {
    expect(countWords('')).toBe(0);
  });

  it('should count words correctly with consecutive spaces between words', () => {
    expect(countWords('Hello    world')).toBe(2);
    expect(countWords('Palabra1    palabra2     palabra3')).toBe(3);
  });
});

describe('findMax', () => {
  it('should return the maximum with an array of positive numbers', () => {
    expect(findMax([1, 2, 3, 4, 5])).toBe(5);
    expect(findMax([10, 20, 5, 15])).toBe(20);
  });

  it('should return the maximum with an array of negative numbers', () => {
    expect(findMax([-1, -2, -3, -4, -5])).toBe(-1);
    expect(findMax([-10, -20, -5, -15])).toBe(-5);
  });

  it('should return null with an empty array', () => {
    expect(findMax([])).toBeNull();
  });

  it('should return the number when all numbers are equal', () => {
    expect(findMax([5, 5, 5, 5])).toBe(5);
    expect(findMax([-3, -3, -3])).toBe(-3);
  });
});

describe('isDivisible', () => {
  it('should return true with divisible numbers', () => {
    expect(isDivisible(10, 5)).toBe(true);
    expect(isDivisible(20, 4)).toBe(true);
    expect(isDivisible(15, 3)).toBe(true);
  });

  it('should return false with non-divisible numbers', () => {
    expect(isDivisible(10, 3)).toBe(false);
    expect(isDivisible(7, 2)).toBe(false);
    expect(isDivisible(15, 4)).toBe(false);
  });

  it('should return an error message when divisor is 0', () => {
    expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
    expect(isDivisible(-5, 0)).toBe('No se puede dividir entre cero');
  });

  it('should work correctly with negative numbers as input', () => {
    expect(isDivisible(-10, 5)).toBe(true);
    expect(isDivisible(10, -5)).toBe(true);
    expect(isDivisible(-10, -5)).toBe(true);
    expect(isDivisible(-10, 3)).toBe(false);
  });
});
