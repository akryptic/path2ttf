<script lang="ts">
	let { class: className }: { class?: string } = $props();
</script>

<span class="font-mono font-semibold tracking-wide {className ? className : ''}" aria-hidden="true">
	path2<span class="ml-1 inline-block text-primary">ttf</span>
</span>
