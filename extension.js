const vscode = require('vscode');
const { generatePropertySnippet, getIndentation } = require('./src/propertyGenerator');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const generateGetPropertyCommand = vscode.commands.registerCommand('csharp-property-generator.generateGetProperty', function () {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.languageId !== 'csharp') {
      return;
    }

    const line = editor.document.lineAt(editor.selection.active.line).text;
    const snippet = generatePropertySnippet(line);

    if (!snippet) {
      vscode.window.showInformationMessage('No suitable field found on the current line.');
      return;
    }

    const edit = new vscode.WorkspaceEdit();
    const indentation = getIndentation(line);
    const targetLine = editor.selection.active.line + 1;
    edit.insert(editor.document.uri, new vscode.Position(targetLine, 0), `${indentation}${snippet}\n`);

    vscode.workspace.applyEdit(edit).then(() => {
      vscode.window.showInformationMessage('Generated get-property.');
    });
  });

  const codeActionProvider = vscode.languages.registerCodeActionsProvider(
    { language: 'csharp' },
    {
      provideCodeActions(document, range) {
        const line = document.lineAt(range.start.line).text;
        const snippet = generatePropertySnippet(line);

        if (!snippet) {
          return [];
        }

        const edit = new vscode.WorkspaceEdit();
        const indentation = getIndentation(line);
        const targetLine = range.start.line + 1;
        edit.insert(document.uri, new vscode.Position(targetLine, 0), `${indentation}${snippet}\n`);

        const action = new vscode.CodeAction('Generate get-property', vscode.CodeActionKind.RefactorRewrite);
        action.edit = edit;
        action.isPreferred = true;

        return [action];
      }
    },
    {
      providedCodeActionKinds: [vscode.CodeActionKind.RefactorRewrite]
    }
  );

  context.subscriptions.push(
    generateGetPropertyCommand,
    codeActionProvider
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
