import { describe, expect, it } from "vitest";
import { greet } from "./index.ts";

describe("greet", () => {
  it("greets by name", () => {
    expect(greet("Wil")).toBe("Hello, Wil!");
  });
});
