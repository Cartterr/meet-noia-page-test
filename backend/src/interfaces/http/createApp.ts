import cors from "cors";
import express from "express";
import type { CreateGreetingUseCase } from "../../application/CreateGreetingUseCase.js";

export const createApp = (createGreeting: CreateGreetingUseCase) => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.get("/api/hello", (_request, response) => {
    response.json(createGreeting.execute());
  });

  return app;
};
