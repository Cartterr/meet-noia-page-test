import type { Greeting } from "../domain/Greeting";
import type { GreetingGateway } from "../application/GetGreetingUseCase";

export class BackendGreetingGateway implements GreetingGateway {
  constructor(private readonly apiBaseUrl: string) {}

  async fetchGreeting(): Promise<Greeting> {
    const response = await fetch(`${this.apiBaseUrl}/api/hello`);

    if (!response.ok) {
      throw new Error(`Backend request failed (${response.status})`);
    }

    return (await response.json()) as Greeting;
  }
}