# C# Property Generator: VS Code Extension

This extension generates a public read-only property from a `private` or
`protected` C# field.

```csharp
private readonly SceneReference _sceneReference;
public SceneReference SceneReference => _sceneReference;
```

## Usage

1. Open a `.cs` file and place the cursor on a field declaration.
2. Press `Ctrl+Alt+G` (`Cmd+Alt+G` on macOS).

You can also run the command in the following ways:

- Open the editor context menu and select
  **C# Property Generator: Generate Get Property**.
- Open the Command Palette with `Ctrl+Shift+P` and run the same command.
- Open the Code Actions menu with `Ctrl+.` and select
  **Generate get-property**.

The extension supports `private` and `protected` fields, the `readonly`
modifier, nullable types, arrays, generic types, and a single attribute before
the field declaration.

## Running the Extension During Development

1. Open this directory in VS Code.
2. Press `F5` and select **Run Extension**.
3. In the new **Extension Development Host** window, open a C# project and use
   the extension as described above.

After making changes, press `Ctrl+R` in the Extension Development Host window
to reload the extension.

## Installing the Extension Locally

Create a VSIX package from the project root:

```powershell
npx @vscode/vsce package
```

Install the generated package:

```powershell
code --install-extension .\csharp-property-generator-0.0.1.vsix
```

The VSIX file name changes when the version in `package.json` changes. To
replace an already installed version, run the installation command with the
`--force` option.
