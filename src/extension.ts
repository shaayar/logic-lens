import * as vscode from "vscode";
import { runAnalysis } from "./analyzer";
import { toggleMode } from "./modes/modeManager";

export function activate(context: vscode.ExtensionContext) {

  const runCheck = vscode.commands.registerCommand(
    "logicLens.runCheck",
    () => runAnalysis()
  );

  const modeToggle = vscode.commands.registerCommand(
    "logicLens.toggleMode",
    () => toggleMode()
  );

  context.subscriptions.push(runCheck, modeToggle);
}

export function deactivate() {}
