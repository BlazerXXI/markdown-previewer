import './Editor.css'

const Editor = (props) => {
	const { content, onChange } = props;
	return (
		<div id="editor">
			<div id="editor-header">Editor</div>
			<textarea
				id="editor-textarea"
				value={content}
				onChange={(e) => onChange(e.target.value)}
			/>
		</div>
	);
};

export default Editor;
