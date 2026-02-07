import type { ClockPort } from "../application/ClockPort.js";

export class SystemClock implements ClockPort {
  now(): Date {
    return new Date();
  }
}
