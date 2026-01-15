import * as vscode from "vscode";

let mode: "coach" | "strict" = "coach";

export function toggleMode() {
  mode = mode === "coach" ? "strict" : "coach";

  vscode.window.showInformationMessage(
    `LogicLens: ${mode.toUpperCase()} mode enabled`
  );
}

export function getMode() {
  return mode;
}
