<script lang="ts">
	import type { Task } from '$lib/stores/todoStore';
	import ConfirmModal from './ConfirmModal.svelte';
	import { deleteTask, editTask, toggleTask } from '$lib/services/firestore';
	import { scale } from 'svelte/transition';

	export let task: Task;

	let isEditing = false;
	let editedText = task.text;
	let showConfirm = false;


	const handleDelete = () => {
		deleteTask(task.id);
		showConfirm = false; 
	};

	const saveEdit = () => {
		if (editedText.trim()) {
			editTask(task.id, editedText);
			isEditing = false;
		}
	};
</script>

<div class="flex items-center justify-between gap-4 border-b py-2">
	{#if isEditing}
		<div class="flex w-full items-center gap-2">
			<input
				class="w-full flex-1 rounded border px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
				bind:value={editedText}
				on:keydown={(e) => e.key === 'Enter' && saveEdit()}
				aria-label="Edit task"
			/>
			<div class="flex gap-2">
				<button
					class="flex items-center justify-center rounded bg-green-500 p-2 text-white transition hover:bg-green-600"
					on:click={saveEdit}
					aria-label="Save changes">💾</button
				>
				<button
					class="flex items-center justify-center rounded bg-gray-400 p-2 text-white transition hover:bg-gray-500"
					on:click={() => (isEditing = false)}
					aria-label="Cancel edit">❌</button
				>
			</div>
		</div>
	{:else}
		<div class="flex min-w-0 flex-1 items-center gap-3">
			<input
				type="checkbox"
				class="h-5 w-5 shrink-0 cursor-pointer rounded text-blue-600 focus:ring-blue-500"
				checked={task.done}
				on:change={() => toggleTask(task.id, task.done)}
				aria-labelledby="task-text-{task.id}"
			/>
			<span
				id="task-text-{task.id}"
				class="break-words sm:truncate {task.done ? 'text-gray-500 line-through' : ''}"
				title={task.text}
			>
				{task.text}
			</span>
		</div>

		<div class="flex shrink-0 gap-3">
			{#if !task.done}
				<button
					class="p-1 text-yellow-500 transition hover:text-yellow-700"
					on:click={() => (isEditing = true)}
					aria-label="Edit task">✏️</button
				>
			{/if}
			<button
				class="p-1 text-red-500 transition hover:text-red-700"
				on:click={() => (showConfirm = true)}
				aria-label="Delete task">🗑️</button
			>	
		</div>
	{/if}
</div>

{#if showConfirm}
	<ConfirmModal
		message="Do you really want to delete this task?"
		onConfirm={handleDelete}
		onCancel={() => (showConfirm = false)}
	/>
{/if}