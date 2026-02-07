import type { Greeting } from "../domain/Greeting.js";
import type { ClockPort } from "./ClockPort.js";

export class CreateGreetingUseCase {
  constructor(private readonly clock: ClockPort) {}

  execute(): Greeting {
    return {
      message: "Hello from backend",
      source: "backend",
      createdAt: this.clock.now().toISOString()
    };
  }
}
