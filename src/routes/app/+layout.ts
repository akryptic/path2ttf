import type { INavData } from '#lib/types.ts';
import { Eye, MousePointerClick } from '@lucide/svelte';

export const load = () => {
	const navData: INavData[] = [
		{ Icon: MousePointerClick, label: 'Pick Icons', path: '/app/pick' },
		{ Icon: Eye, label: 'Preview Font', path: '/app/preview' }
	];

	return {
		navData
	};
};
