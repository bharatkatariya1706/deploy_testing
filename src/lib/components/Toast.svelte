<script lang="ts">
	import { fly } from 'svelte/transition';

	export let message = '';
	export let type: 'error' | 'success' = 'error';
	export let show = false;
</script>

{#if show}
	
	<div
		transition:fly={{ y: -50, duration: 300 }}
		class="fixed top-5 left-4 right-4 z-50 rounded-lg px-4 py-3 text-center text-white shadow-lg sm:left-1/2 sm:right-auto sm:top-6 sm:w-auto sm:max-w-md sm:-translate-x-1/2"
		class:bg-red-600={type === 'error'}
		class:bg-green-600={type === 'success'}
		role="alert"
	>
		{message}
	</div>
{/if}