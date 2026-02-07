import { CreateGreetingUseCase } from "./application/CreateGreetingUseCase.js";
import { SystemClock } from "./infrastructure/SystemClock.js";
import { createApp } from "./interfaces/http/createApp.js";

const port = Number(process.env.PORT ?? 3000);
const app = createApp(new CreateGreetingUseCase(new SystemClock()));

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
