<script lang="ts">
  import { signup, signInWithGoogle } from '$lib/services/auth';
  import { goto } from '$app/navigation';
  import Toast from '$lib/components/Toast.svelte';
  import Loader from '$lib/components/Loader.svelte';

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

  const handleSignup = async () => {
    isLoading = true;
    try {
      await signup(email, password);
      goto('/');
    } catch (err: any) {
      showToastWith(err.message || 'Signup failed');
    } finally {
      isLoading = false;
    }
  };

  const handleGoogleSignup = async () => {
    isLoading = true;
    try {
      await signInWithGoogle();
      goto('/');
    } catch (err: any) {
      showToastWith(err.message || 'Google signup failed');
    } finally {
      isLoading = false;
    }
  };
</script>

<!-- Toast and Loader -->
<Toast message={error} show={showToast} type="error" />
<Loader show={isLoading} />

<div class="max-w-md mx-auto mt-12 p-6 bg-white rounded shadow-md border border-gray-200">
  <h1 class="text-2xl font-bold mb-6 text-center">Sign Up for Todo App</h1>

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
      on:click={handleSignup}
      class="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:opacity-50"
      disabled={isLoading}
    >
      Sign Up
    </button>

    <div class="relative text-center my-2 text-gray-500 text-sm">or</div>

    <button
      on:click={handleGoogleSignup}
      class="w-full px-4 py-2 border rounded hover:bg-gray-100 flex items-center justify-center gap-2 disabled:opacity-50"
      disabled={isLoading}
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="Google"
        class="w-5 h-5"
      />
      <span>Sign up with Google</span>
    </button>

    <p class="text-sm text-center mt-4">
      Already have an account?
      <a href="/login" class="text-blue-600 hover:underline">Log in</a>
    </p>
  </div>
</div>
