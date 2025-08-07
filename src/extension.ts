import * as vscode from 'vscode';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

interface InputSource {
    id: string;
    name: string;
    language?: string;
}

export function activate(context: vscode.ExtensionContext) {
    console.log('Command Palette IME extension is now active');

    let disposable = vscode.commands.registerCommand('commandPaletteIme.showCommandPalette', async () => {
        const config = vscode.workspace.getConfiguration('commandPaletteIme');
        const enabled = config.get<boolean>('enabled', true);
        
        if (!enabled) {
            await vscode.commands.executeCommand('workbench.action.showCommands');
            return;
        }

        try {
            await switchToTargetIME();
        } catch (error) {
            console.error('Failed to switch IME:', error);
        }
        
        await vscode.commands.executeCommand('workbench.action.showCommands');
    });

    context.subscriptions.push(disposable);
}

async function checkInputSourceSelectorExists(): Promise<boolean> {
    try {
        const config = vscode.workspace.getConfiguration('commandPaletteIme');
        const inputSourceSelectorPath = config.get<string>('inputSourceSelectorPath', 'InputSourceSelector');
        
        await execAsync(`which ${inputSourceSelectorPath}`);
        return true;
    } catch (error) {
        return false;
    }
}

async function getAvailableInputSources(): Promise<InputSource[]> {
    try {
        const config = vscode.workspace.getConfiguration('commandPaletteIme');
        const inputSourceSelectorPath = config.get<string>('inputSourceSelectorPath', 'InputSourceSelector');
        
        const { stdout } = await execAsync(`${inputSourceSelectorPath} list`);
        const inputSources: InputSource[] = [];
        
        const lines = stdout.trim().split('\n');
        for (const line of lines) {
            if (line.trim()) {
                const match = line.match(/^(.+?)\s+\((.+?)\)\s*(?:\[(.+?)\])?$/);
                if (match) {
                    inputSources.push({
                        id: match[1].trim(),
                        name: match[2].trim(),
                        language: match[3]?.trim()
                    });
                }
            }
        }
        
        return inputSources;
    } catch (error) {
        console.error('Failed to get available input sources:', error);
        return [];
    }
}

async function switchToTargetIME(): Promise<void> {
    const exists = await checkInputSourceSelectorExists();
    if (!exists) {
        vscode.window.showWarningMessage(
            'InputSourceSelector not found. Please install InputSourceSelector to use IME switching feature.',
            'Learn More'
        ).then(selection => {
            if (selection === 'Learn More') {
                vscode.env.openExternal(vscode.Uri.parse('https://github.com/minoki/InputSourceSelector'));
            }
        });
        return;
    }

    const config = vscode.workspace.getConfiguration('commandPaletteIme');
    const targetInputSource = config.get<string>('targetInputSource', 'com.apple.keylayout.US');
    const inputSourceSelectorPath = config.get<string>('inputSourceSelectorPath', 'InputSourceSelector');

    try {
        await execAsync(`${inputSourceSelectorPath} select "${targetInputSource}"`);
    } catch (error) {
        console.error('Failed to switch to target IME:', error);
        vscode.window.showErrorMessage(`Failed to switch to IME: ${targetInputSource}`);
    }
}

export function deactivate() {}