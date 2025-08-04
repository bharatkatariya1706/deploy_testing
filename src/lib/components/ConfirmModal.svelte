<script lang="ts">
	import { scale } from 'svelte/transition';

	// Define the props the component will accept
	type Props = {
		message: string;
		onConfirm: () => void;
		onCancel: () => void;
	};

	let { message, onConfirm, onCancel }: Props = $props();
</script>

<div
	transition:scale={{ duration: 200, start: 0.95, opacity: 0.5 }}
	class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
>
	<div class="w-[90%] max-w-sm rounded bg-white p-6 text-center shadow-lg">
		<p class="mb-4 text-lg font-medium">{message}</p>
		<div class="flex justify-center gap-4">
			<button class="rounded bg-red-600 px-4 py-2 text-white" on:click={onConfirm}> Yes </button>
			<button class="rounded bg-gray-300 px-4 py-2 text-black" on:click={onCancel}> No </button>
		</div>
	</div>
</div>