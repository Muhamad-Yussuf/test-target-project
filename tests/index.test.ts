import { describe, expect, test } from "bun:test"
import { add, greet, isEven, Counter } from "../src/index"

describe("fixture project — exercises Testing Agent's run-tests/check-coverage", () => {
  test("add", () => {
    expect(add(2, 3)).toBe(5)
  })

  test("greet", () => {
    expect(greet("OrchestrAI")).toBe("Hello, OrchestrAI!")
  })

  test("isEven", () => {
    expect(isEven(4)).toBe(true)
    expect(isEven(5)).toBe(false)
  })

  test("Counter increments and resets", () => {
    const counter = new Counter()
    expect(counter.increment()).toBe(1)
    expect(counter.increment()).toBe(2)
    counter.reset()
    expect(counter.increment()).toBe(1)
  })
})
