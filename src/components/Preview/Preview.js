import { marked } from "marked";
import "./Preview.css";

const Preview = (props) => {
	const { content, setContent } = props;

	const htmlContent = marked(content || "");

	return (
		<div id="preview">
			<div id="content" dangerouslySetInnerHTML={{ __html: htmlContent }} />
		</div>
	);
};

export default Preview;
