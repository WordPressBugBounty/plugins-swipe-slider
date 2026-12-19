import { useEffect } from 'react';

import { useWPAjax, useWPOptionQuery } from '../../../pev-tools/hooks';

const useRenderBlocks = (nonceOptKey, content) => {
	const { data: helper } = useWPOptionQuery(nonceOptKey);
	const { data = null, refetch, isLoading = true } = useWPAjax('renderBlocks', { _wpnonce: helper?.nonce, _content: content }, true);

	useEffect(() => {
		refetch();
	}, [helper, content]);

	return { data, isLoading };
};
export default useRenderBlocks;