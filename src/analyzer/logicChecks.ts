import * as vscode from "vscode";
import { diagnosticManager } from "../diagnostics/diagnosticManager";
import { getMode } from "../modes/modeManager";

export function runLogicChecks(doc: vscode.TextDocument) {
  const text = doc.getText();
  const mode = getMode();

  if (text.includes("for") && text.includes("<= arr.length")) {
    const diagnostic = new vscode.Diagnostic(
      new vscode.Range(0, 0, 0, 10),
      "Possible out-of-bounds access: loop runs one extra iteration.",
      mode === "strict"
        ? vscode.DiagnosticSeverity.Error
        : vscode.DiagnosticSeverity.Warning
    );

    diagnosticManager.add(doc.uri, diagnostic);
  }
}
