// No doc comments on purpose — a realistic target for
// Documentation Agent's document-api skill to fill in.

export function add(a: number, b: number): number {
  return a + b
}

export function greet(name: string): string {
  return `Hello, ${name}!`
}

export function isEven(n: number): boolean {
  return n % 2 === 0
}

export class Counter {
  private value = 0

  increment(): number {
    this.value += 1
    return this.value
  }

  reset(): void {
    this.value = 0
  }
}
