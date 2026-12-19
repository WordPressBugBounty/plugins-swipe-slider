import Layout from './Layout';
import Slides from './Slides';

const General = (props) => {
	const { attributes, setAttributes, updateObject } = props;

	return <>
		<Slides {...props} />

		<Layout {...{ attributes, setAttributes, updateObject }} />
	</>
}
export default General;