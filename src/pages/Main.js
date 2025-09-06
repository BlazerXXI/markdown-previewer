import { useState } from "react";
import Editor from "../components/Editor/Editor";
import Preview from "../components/Preview/Preview";
import { defaultContent } from "../utils/defaultContent";
import './Main.css'

const Main = () => {
	const [content, setContent] = useState(defaultContent || "");

	return (
		<div id="main">
			<Editor content={content} onChange={setContent} />
			<Preview content={content} setContent={setContent} />
		</div>
	);
};

export default Main;
