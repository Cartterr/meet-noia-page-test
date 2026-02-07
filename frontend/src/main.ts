import "./style.css";
import { GetGreetingUseCase } from "./application/GetGreetingUseCase";
import { BackendGreetingGateway } from "./infrastructure/BackendGreetingGateway";
import { renderError, renderGreeting, renderLoading } from "./ui/renderView";

const root = document.querySelector<HTMLElement>("#app");

if (!root) {
  throw new Error("#app root element is missing");
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";
const useCase = new GetGreetingUseCase(new BackendGreetingGateway(apiBaseUrl));

const run = async (): Promise<void> => {
  renderLoading(root);

  try {
    const greeting = await useCase.execute();
    renderGreeting(root, greeting);
  } catch (error) {
    renderError(root, error as Error);
  }
};

void run();