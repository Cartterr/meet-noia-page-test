import type { Greeting } from "../domain/Greeting";

export interface GreetingGateway {
  fetchGreeting: () => Promise<Greeting>;
}

export class GetGreetingUseCase {
  constructor(private readonly gateway: GreetingGateway) {}

  execute(): Promise<Greeting> {
    return this.gateway.fetchGreeting();
  }
}