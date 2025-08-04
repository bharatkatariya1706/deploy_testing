<script lang="ts">
	import { navigating } from '$app/stores';
	import Loader from '$lib/components/Loader.svelte';
	import '../app.css';

	let { children } = $props();
</script>

{#if $navigating}
	<div class="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-white/50 backdrop-blur-sm">
		<Loader />
	</div>
{/if}

{@render children()}
