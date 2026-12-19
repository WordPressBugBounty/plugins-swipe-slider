import { useState, useEffect } from 'react';

const useDemos = (type = 'blocks', category, block, search = '') => {
	const [blockNames, setBlockNames] = useState([]);
	const [patternsCategories, setPatternsCategories] = useState([]);
	const [templates, setTemplates] = useState([]);
	const [totalCount, setTotalCount] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		setIsLoading(true);
		setError(null);

		const categoryURL = `https://demo.pluginenvision.com/wp-json/wp/v1/templates/blocks/taxonomies/templates-plugin,${type === 'blocks' ? 'block-name,block-category' : 'pattern-category'}?plugin=swipe-slider`;

		const patternsCatURL = `https://demo.pluginenvision.com/wp-json/wp/v1/templates/${type}/?plugin=swipe-slider${category ? `&category=${encodeURIComponent(category)}` : ''}${block ? `&block=${encodeURIComponent(block)}` : ''}&search=${encodeURIComponent(search)}`;

		Promise.all([
			fetch(categoryURL)
				.then(res => res.json())
				.then(data => {
					setPatternsCategories(data?.['pattern-category'] || []);
					setBlockNames(data?.['block-name'] || []);
				})
				.catch(err => setError(err.message)),
			fetch(patternsCatURL)
				.then(res => res.json())
				.then(data => {
					setTemplates(data?.templates || []);
					setTotalCount(parseInt(data?.count || 0));
					setError(data?.error || null);
				})
				.catch(err => setError(err.message)),
		]).finally(() => setIsLoading(false));
	}, []);

	return {
		demos: {
			types: [
				{ label: 'Patterns', name: 'patterns' },
				{ label: 'Blocks', name: 'blocks' }
			],
			categories: type === 'blocks' ? blockNames : patternsCategories,
			templates,
			totalCount
		},
		isLoading,
		error
	};
};

export default useDemos;
