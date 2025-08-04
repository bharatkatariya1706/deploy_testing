<script lang="ts">
	import { user } from '$lib/stores/authStore';
	import { todoStore } from '$lib/stores/todoStore';
	import { listenForTasks } from '$lib/services/firestore';
	import TaskItem from './TaskItem.svelte';
	import { fade } from 'svelte/transition'; 
	import { flip } from 'svelte/animate';

	// Reactive statement: whenever the $user store changes, this code runs.
	$: listenForTasks($user);

	// These reactive variables will update whenever $todoStore changes.
	$: todo = $todoStore.filter((t) => !t.done);
	$: completed = $todoStore.filter((t) => t.done);
</script>

<div class="flex flex-col w-full gap-6 flex-grow lg:flex-row">
	<div
		class="flex-1 min-h-[300px] max-h-[500px] overflow-y-auto rounded border border-gray-200 bg-gray-50 p-4 shadow-sm"
	>
		<h2 class="mb-2 text-lg font-semibold text-blue-700">
			📝 Todo Tasks
			<span class="px-2 py-0.5 text-sm font-normal text-blue-700 bg-blue-100 rounded-full">
				{todo.length}
			</span>
		</h2>

		{#if todo.length}
			{#each todo as task (task.id)}
				<div animate:flip={{ duration: 300 }} transition:fade={{ duration: 200 }}>
					<TaskItem {task} />
				</div>
			{/each}
		{:else}
			<p class="text-sm text-gray-400">No pending tasks.</p>
		{/if}
	</div>

	<div
		class="flex-1 min-h-[300px] max-h-[500px] overflow-y-auto rounded border border-gray-200 bg-gray-50 p-4 shadow-sm"
	>
		<h2 class="mb-2 text-lg font-semibold text-green-700">
			✅ Done Tasks
			<span class="px-2 py-0.5 text-sm font-normal text-green-700 bg-green-100 rounded-full">
				{completed.length}
			</span>
		</h2>
		{#if completed.length}
			{#each completed as task (task.id)}
				<div animate:flip={{ duration: 300 }} transition:fade={{ duration: 200 }}>
					<TaskItem {task} />
				</div>
			{/each}
		{:else}
			<p class="text-sm text-gray-400">No completed tasks yet.</p>
		{/if}
	</div>
</div>