const vscode = require('vscode')
const transformations = require('./transformations')

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	const camelCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toCamelCase',
		commandTemplate((text) => transformations.toCamelCase(text))
	)

	const pascalCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toPascalCase',
		commandTemplate((text) => transformations.toPascalCase(text))
	)

	const snakeCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toSnakeCase',
		commandTemplate((text) => transformations.toSnakeCase(text))
	)

	const screamingSnakeCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toScreamingSnakeCase',
		commandTemplate((text) => transformations.toScreamingSnakeCase(text))
	)

	const kebabCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toKebabCase',
		commandTemplate((text) => transformations.toKebabCase(text))
	)

	const trainCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toTrainCase',
		commandTemplate((text) => transformations.toTrainCase(text))
	)

	const titleCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toTitleCase',
		commandTemplate((text) => transformations.toTitleCase(text))
	)

	const sentenceCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toSentenceCase',
		commandTemplate((text) => transformations.toSentenceCase(text))
	)

	const upperCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toUpperCase',
		commandTemplate((text) => transformations.toUpperCase(text))
	)

	const lowerCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toLowerCase',
		commandTemplate((text) => transformations.toLowerCase(text))
	)

	const dotCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toDotCase',
		commandTemplate((text) => transformations.toDotCase(text))
	)

	const pathCaseCmd = vscode.commands.registerCommand(
		'casingfriend.toPathCase',
		commandTemplate((text) => transformations.toPathCase(text))
	)

	context.subscriptions.push(camelCaseCmd, pascalCaseCmd, snakeCaseCmd,
		screamingSnakeCaseCmd, kebabCaseCmd, trainCaseCmd, titleCaseCmd,
		sentenceCaseCmd, upperCaseCmd, lowerCaseCmd, dotCaseCmd, pathCaseCmd)
}

function commandTemplate(transformationCallback) {
	return () => {
		const editor = vscode.window.activeTextEditor
		if (!editor) {
			return
		}

		let selection = editor.selection
		if (selection.isEmpty) {
			const wordRange = editor.document.getWordRangeAtPosition(selection.start);

			if (wordRange) {
				selection = wordRange;
			} else {
				return;
			}
		}

		const text = editor.document.getText(selection)
		const transformed = transformationCallback(text)

		editor.edit(editBuilder => {
			editBuilder.replace(selection, transformed)
		})
	}
}

function deactivate() { }

module.exports = {
	activate,
	deactivate
}
