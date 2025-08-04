<script lang="ts">
	import Toast from '$lib/components/Toast.svelte';
	import { addTask, deleteAllTasks } from '$lib/services/firestore';
	import ConfirmModal from './ConfirmModal.svelte';
	import { user } from '$lib/stores/authStore';
	import { get } from 'svelte/store';

	let task = '';
	let showToast = false;
	let toastMessage = '';
	let toastType: 'error' | 'success' = 'success';
	let showConfirm = false;

	const showToastWith = (message: string, type: 'error' | 'success') => {
		showToast = false;
		toastMessage = message;
		toastType = type;

		setTimeout(() => {
			showToast = true;
			setTimeout(() => (showToast = false), 2000);
		}, 10);
	};

	const handleAddTask = () => {
		const currentUser = get(user);
		if (!currentUser) {
			showToastWith('⚠️ Login to add tasks', 'error');
			return;
		}

		const trimmed = task.trim();
		if (!trimmed) {
			showToastWith('⚠️ Please enter a task to add', 'error');
			return;
		}
		if (trimmed.length > 250) {
			showToastWith('⚠️ Task must be under 250 characters', 'error');
			return;
		}

		addTask(trimmed, currentUser.uid);
		task = '';
		showToastWith('✅ Task added successfully', 'success');
	};

	const handleRemoveAll = () => {
		const currentUser = get(user);
		if (currentUser) {
			deleteAllTasks(currentUser.uid);
			showToastWith('🧹 All tasks cleared', 'success');
			showConfirm=false;
		}
	};
</script>

<Toast message={toastMessage} show={showToast} type={toastType} />

<div class="w-full flex flex-col gap-2 sm:flex-row sm:items-end">
	<div class="w-full sm:flex-1">
		<input
			class="w-full rounded border border-gray-300 px-4 py-2 focus:outline-none focus:ring focus:ring-blue-300"
			bind:value={task}
			placeholder="Add a new task..."
			on:keydown={(e) => e.key === 'Enter' && handleAddTask()}
		/>
	</div>

	<div class="w-full flex gap-2 sm:w-auto">
		<button
			class="flex-1 rounded bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 sm:flex-none"
			on:click={handleAddTask}
			
		>
			Add
		</button>
		<button
			class="flex-1 rounded bg-red-600 px-4 py-2 text-white transition hover:bg-red-700 sm:flex-none"
			on:click={()=> showConfirm = true}
			disabled={!$user}
		>
			Remove All
		</button>
	</div>
</div>

{#if showConfirm}
  <ConfirmModal 
    message="Do you really want to remove all tasks?"
	onConfirm={handleRemoveAll}
	onCancel={()=>showConfirm=false} 
  />
{/if}