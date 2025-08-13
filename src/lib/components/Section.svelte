<script lang="ts">
  let { 
    id, 
    title, 
    subtitle = "", 
    emoji = "", 
    bgClass = "bg-white", 
    children 
  } = $props();
</script>

<section {id} class="py-20 {bgClass}">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">{title}</h2>
      {#if emoji}
        <div class="text-6xl mb-8">{emoji}</div>
      {/if}
      {#if subtitle}
        <p class="text-xl text-traditional-brown">{subtitle}</p>
      {/if}
    </div>
    
    {@render children()}
  </div>
</section>