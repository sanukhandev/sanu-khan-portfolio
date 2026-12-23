import { mount } from "@zaakiyjs/dom";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { App } from "./App";
import { finishFirstPaint } from "./first-paint";

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

try {
  mount(() => <App />, target);
} catch (error) {
  finishFirstPaint(false);
  throw error;
}
