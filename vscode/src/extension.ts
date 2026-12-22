import * as vscode from "vscode";

const SERVER_URL = "https://pepys.co/api/mcp";
const VERSION = "1.0.0";

export function activate(context: vscode.ExtensionContext) {
  const changed = new vscode.EventEmitter<void>();
  context.subscriptions.push(
    changed,
    vscode.lm.registerMcpServerDefinitionProvider("pepys.transcribe", {
      onDidChangeMcpServerDefinitions: changed.event,
      // VS Code handles sign-in itself: the server answers 401 with OAuth metadata.
      provideMcpServerDefinitions: async () => [
        new vscode.McpHttpServerDefinition("Pepys Transcribe", vscode.Uri.parse(SERVER_URL), {}, VERSION),
      ],
    }),
  );
}

export function deactivate() {}
