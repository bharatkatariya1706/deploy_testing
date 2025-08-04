<script lang="ts">
  import TaskInput from '$lib/components/TaskInput.svelte';
  import TaskList from '$lib/components/TaskList.svelte';
  import ConfirmModal from '$lib/components/ConfirmModal.svelte';
  import { user } from '$lib/stores/authStore';
  import { logout } from '$lib/services/auth';

  let showConfirmLogout = false;
let isLoggingOut = false;

const handleLogout = async () => {
		isLoggingOut = true;
		try {
			await logout();
		} catch (err) {
			console.error('Logout failed', err);
		} finally {
			isLoggingOut = false;
			showConfirmLogout = false; 
		}
	};
</script>

<!-- Header section -->
<header class="w-full px-6 py-4 bg-white shadow-md flex justify-between items-center sticky top-0 z-10">
<h1 class="text-xl sm:text-2xl font-bold flex items-center gap-2">📝 Todo App</h1>

<div class="space-x-2 flex items-center">
  {#if $user}
    <span class="text-sm text-gray-700 hidden sm:inline">Hello, {$user.email}</span>
    <button
				class="rounded border bg-red-600 px-3 py-1 text-white hover:bg-red-700 disabled:opacity-60"
				on:click={() => (showConfirmLogout = true)}
				disabled={isLoggingOut}
			>
				Logout
			</button>
  {:else}
   <p class="hidden sm:inline">Please Login</p>
    <a href="/login" class="px-3 py-1 border rounded hover:bg-gray-100">Login</a>
    <a
      href="/signup"
      class="px-3 py-1 border rounded bg-blue-600 text-white hover:bg-blue-700"
      >Sign Up</a
    >
  {/if}
</div>
</header>

<!-- main section -->
<main class="min-h-[90vh] bg-gray-100 flex justify-center items-start p-4">
  <div class="bg-white shadow-xl rounded-lg p-6 w-full max-w-6xl min-h-[80vh] flex flex-col gap-6">
    <!-- task input field component -->
    <TaskInput />
    <hr />
    <div class="flex flex-col lg:flex-row gap-6 flex-grow">
      <!-- task list component -->
      <TaskList />
    </div>
  </div>
</main>

<!-- confirmation popup -->
{#if showConfirmLogout}
	<ConfirmModal
		message="Are you sure you want to logout?"
		onConfirm={handleLogout}
		onCancel={() => (showConfirmLogout = false)}
	/>
{/if}
