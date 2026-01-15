import * as vscode from "vscode";
import * as ts from "typescript";
import { diagnosticManager } from "../diagnostics/diagnosticManager";
import { getMode } from "../modes/modeManager";

export function runSyntaxChecks(doc: vscode.TextDocument) {
  if (!["javascript", "typescript"].includes(doc.languageId)) return;

  const sourceFile = ts.createSourceFile(
    doc.fileName,
    doc.getText(),
    ts.ScriptTarget.Latest,
    true
  );

  const declaredVariables = new Map<string, ts.Identifier[]>();
  const usedVariables = new Set<string>();
  const scopeStack: Set<string>[] = [new Set()];

  const mode = getMode();

  function visit(node: ts.Node) {
    // Enter new block scope
    if (
      ts.isBlock(node) ||
      ts.isFunctionLike(node)
    ) {
      scopeStack.push(new Set());
    }

    // Variable declaration
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      const name = node.name.text;
      scopeStack[scopeStack.length - 1].add(name);

      if (!declaredVariables.has(name)) {
        declaredVariables.set(name, []);
      }
      declaredVariables.get(name)!.push(node.name);
    }

    // Identifier usage
    if (ts.isIdentifier(node)) {
      usedVariables.add(node.text);
    }

    // Equality operator check
    if (
      ts.isBinaryExpression(node) &&
      (node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsToken ||
        node.operatorToken.kind === ts.SyntaxKind.ExclamationEqualsToken)
    ) {
      createDiagnostic(
        node.operatorToken,
        "Avoid '==' or '!='. Use strict equality '===' or '!==' instead.",
        mode === "strict"
          ? vscode.DiagnosticSeverity.Error
          : vscode.DiagnosticSeverity.Warning
      );
    }

    ts.forEachChild(node, visit);

    // Exit scope
    if (
      ts.isBlock(node) ||
      ts.isFunctionLike(node)
    ) {
      scopeStack.pop();
    }
  }

  visit(sourceFile);

  // Unused variable detection
  for (const [name, nodes] of declaredVariables.entries()) {
    if (!usedVariables.has(name)) {
      for (const id of nodes) {
        createDiagnostic(
          id,
          `Variable '${name}' is declared but never used.`,
          mode === "strict"
            ? vscode.DiagnosticSeverity.Error
            : vscode.DiagnosticSeverity.Warning
        );
      }
    }
  }

  // Helper
  function createDiagnostic(
    node: ts.Node,
    message: string,
    severity: vscode.DiagnosticSeverity
  ) {
    const start = doc.positionAt(node.getStart());
    const end = doc.positionAt(node.getEnd());

    diagnosticManager.add(
      doc.uri,
      new vscode.Diagnostic(
        new vscode.Range(start, end),
        message,
        severity
      )
    );
  }
}
