import * as vscode from "vscode";
import { runSyntaxChecks } from "./syntaxChecks";
import { runLogicChecks } from "./logicChecks";
import { diagnosticManager } from "../diagnostics/diagnosticManager";

export function runAnalysis() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) { return; }

    const doc = editor.document;
    diagnosticManager.clear();

    runSyntaxChecks(doc);
    runLogicChecks(doc);
}
