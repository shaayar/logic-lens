import * as vscode from "vscode";

const collection =
  vscode.languages.createDiagnosticCollection("logicLens");

export const diagnosticManager = {
  add(uri: vscode.Uri, diagnostic: vscode.Diagnostic) {
    collection.set(uri, [...(collection.get(uri) || []), diagnostic]);
  },

  clear() {
    collection.clear();
  }
};
