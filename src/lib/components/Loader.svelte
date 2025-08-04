<script lang="ts">
  export let show = false;
</script>

{#if show}
  <div class="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="flex flex-col items-center">
  
      <div class="relative">
      
        <svg class="h-12 w-12" viewBox="0 0 50 50">
          <circle
            class="text-gray-300"
            cx="25"
            cy="25"
            r="20"
            fill="white"
            stroke="currentColor"
            stroke-width="5"
          />
          <circle
            class="text-blue-600 animate-spin-origin"
            cx="25"
            cy="25"
            r="20"
            fill="transparent"
            stroke="currentColor"
            stroke-width="5"
            stroke-linecap="round"
            stroke-dasharray="100"
            stroke-dashoffset="60"
          />
        </svg>
      </div>

      <!-- Loading text -->
      <p class="mt-4 text-sm text-gray-700 font-medium">Loading...</p>
    </div>
  </div>
{/if}

<style>
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  .animate-spin-origin {
    animation: spin 1s linear infinite;
    transform-origin: center;
  }
</style>
