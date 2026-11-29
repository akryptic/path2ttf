<script lang="ts">
	import AppBranding from '#lib/components/AppBranding.svelte';
	import { type INavData } from '#lib/types.ts';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<div class="flex h-full w-full flex-col">
	<header class="border-b-2 border-outline-variant bg-surface-container-low">
		<div class="container mx-auto flex items-center justify-center px-6 py-2">
			<a
				class="inline-flex items-center rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
				href={resolve('/')}
				aria-label="path2ttf home"
			>
				<AppBranding />
			</a>
		</div>
	</header>

	<main class="flex-1 py-2">
		{@render children()}
	</main>

	<!-- Floating navigation -->
	<div
		class="fixed bottom-4 left-1/2 z-99 flex -translate-x-1/2 items-center gap-4 rounded-sm border-2 border-outline bg-surface-container-low p-2 shadow-lg shadow-black/75"
	>
		{#each data.navData as navD, idx (idx + navD.path)}
			{@render navItem(navD, page.url.pathname == navD.path)}
		{/each}
	</div>
</div>

{#snippet navItem({ label, path, Icon }: INavData, isActive?: boolean)}
	<a
		href={resolve(path as Parameters<typeof resolve>[0])}
		class="flex items-center gap-2 rounded text-nowrap px-3 py-2 font-title text-sm font-semibold transition-colors duration-300 {isActive
			? 'rounded-sm bg-primary-container text-on-primary-container'
			: 'text-on-surface-variant hover:bg-primary-container/50'}"
	>
		<Icon class="size-5" />
		<span>{label}</span>
	</a>
{/snippet}
