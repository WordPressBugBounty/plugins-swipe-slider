import { BlockEditorProvider, BlockList } from '@wordpress/block-editor';
import { parse } from '@wordpress/blocks';

// const BlocksPreview = ({ content }) => {
// 	const serializeContent = content.replace(`<!-- wp:paragraph -->
// <p></p>
// <!-- /wp:paragraph -->`, '');
// 	const blocks = parse(serializeContent);

// 	return blocks.length ? <div className='slideContent'>
// 		{blocks.map(block => {
// 			return <Disabled key={block.clientId}>
// 				<ServerSideRender block={block.name} attributes={block.attributes} />
// 			</Disabled >
// 		})}
// 	</div> : null;
// };
// export default BlocksPreview;

// const BlocksPreview = ({ content }) => {
// 	const { data, isLoading } = renderBlocks(ajaxHandles.helper, content);

// 	const serializeContent = content.replace(`<!-- wp:paragraph -->
// <p></p>
// <!-- /wp:paragraph -->`, '');
// 	const blocks = parse(serializeContent);

// 	if (isLoading) {
// 		return null;
// 	}

// 	return data ? <div className='slideContent' dangerouslySetInnerHTML={{ __html: '' }} /> : null;
// };
// export default BlocksPreview;


const BlocksPreview = ({ content }) => {
	const serializeContent = content.replace(`<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->`, '');
	const blocks = parse(serializeContent);

	return blocks?.length ? <BlockEditorProvider value={blocks}>
		<BlockList className='slideContent' />
	</BlockEditorProvider> : null;
};
export default BlocksPreview;


// const BlocksPreview = ({ content }) => {
// 	const serializeContent = content.replace(`<!-- wp:paragraph -->
// <p></p>
// <!-- /wp:paragraph -->`, '');
// 	const blocks = parse(serializeContent);

// 	let myContent = '';
// 	blocks?.map(block => {
// 		myContent += getBlockContent(block);
// 	})

// 	return myContent && <div className='slideContent' dangerouslySetInnerHTML={{ __html: myContent }} />
// };
// export default BlocksPreview;