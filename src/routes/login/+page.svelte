<script lang="ts">
  import { goto } from '$app/navigation';
  import { signin, signInWithGoogle } from '$lib/services/auth';
  import Toast from '$lib/components/Toast.svelte';
  import Loader from '$lib/components/Loader.svelte'; 
	import { tick } from 'svelte';

  let email = '';
  let password = '';
  let error = '';
  let showToast = false;
  let isLoading = false;

  const showToastWith = (msg: string) => {
    error = msg;
    showToast = true;
    setTimeout(() => (showToast = false), 2000);
  };

  const handleLogin = async () => {
    isLoading = true;
    try {
      await signin(email, password);
      goto('/');
    } catch (err: any) {
      showToastWith(err.message || 'Login failed');
    } finally {
      isLoading = false;
    }
  };

const handleGoogleLogin = async () => {
  isLoading = true;
  await tick(); 

  try {
    await signInWithGoogle();
    goto('/');
  } catch (err: any) {
    if (err.code === 'auth/popup-closed-by-user') {
      showToastWith('Google sign-in cancelled');
    } else {
      showToastWith(err.message || 'Google login failed');
    }
  } finally {
    isLoading = false;
  }
};
</script>

<Loader show={isLoading} />
<Toast message={error} show={showToast} type="error" />

<div class="max-w-md mx-auto mt-12 p-6 bg-white rounded shadow-md border border-gray-200">
  <h1 class="text-2xl font-bold mb-6 text-center">Login to Todo App</h1>

  <div class="space-y-4">
    <input
      type="email"
      bind:value={email}
      placeholder="Email"
      class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
    />

    <input
      type="password"
      bind:value={password}
      placeholder="Password"
      class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
    />

    <button
      on:click={handleLogin}
      class="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
      disabled={isLoading}
    >
      Login
    </button>

    <div class="relative text-center my-2 text-gray-500 text-sm">or</div>

    <button
      on:click={handleGoogleLogin}
      class="w-full px-4 py-2 border rounded hover:bg-gray-100 flex items-center justify-center gap-2 disabled:opacity-50"
      disabled={isLoading}
    >
      <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" class="w-5 h-5" />
      <span>Continue with Google</span>
    </button>

    <p class="text-sm text-center mt-4">
      Don't have an account?
      <a href="/signup" class="text-blue-600 hover:underline">Sign up</a>
    </p>
  </div>
</div>
