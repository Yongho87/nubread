<script lang="ts">
  let { item, onUpdateQuantity, onRemove } = $props();
</script>

<div class="flex items-center justify-between bg-white p-4 rounded-lg border border-traditional-brown">
  <div class="flex items-center space-x-4">
    <span class="text-2xl">{item.image}</span>
    <div>
      <h4 class="font-semibold text-traditional-brown">{item.name}</h4>
      <p class="text-traditional-darkbrown">{item.price.toLocaleString()}원</p>
    </div>
  </div>
  
  <div class="flex items-center space-x-4">
    <div class="flex items-center space-x-2">
      <button 
        class="bg-traditional-cream hover:bg-traditional-beige text-traditional-brown w-8 h-8 rounded-full flex items-center justify-center border border-traditional-brown"
        onclick={() => onUpdateQuantity(item.id, item.quantity - 1)}
      >
        -
      </button>
      <span class="w-8 text-center font-semibold text-traditional-darkbrown">{item.quantity}</span>
      <button 
        class="bg-traditional-cream hover:bg-traditional-beige text-traditional-brown w-8 h-8 rounded-full flex items-center justify-center border border-traditional-brown"
        onclick={() => onUpdateQuantity(item.id, item.quantity + 1)}
      >
        +
      </button>
    </div>
    
    <span class="font-semibold text-traditional-brown min-w-[80px] text-right">
      {(item.price * item.quantity).toLocaleString()}원
    </span>
    
    <button 
      class="text-red-600 hover:text-red-800 font-semibold px-2 py-1 border border-red-600 rounded hover:bg-red-50 transition-colors"
      onclick={() => onRemove(item.id)}
    >
      삭제
    </button>
  </div>
</div>