<script>
  import { Button } from '$lib/components/ui/button';
  import CollectionManager from '$lib/components/CollectionManager.svelte';
  import EnvironmentManager from '$lib/components/EnvironmentManager.svelte';
  import HistoryManager from '$lib/components/HistoryManager.svelte';
  
  let { onSelectRequest } = $props();
  
  let activeTab = $state('collections');
  
  const tabs = [
    { id: 'collections', label: 'Collections', icon: 'folder' },
    { id: 'environments', label: 'Environments', icon: 'globe' },
    { id: 'history', label: 'History', icon: 'clock' }
  ];
  
  function getIcon(iconName) {
    const icons = {
      folder: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
      globe: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
      clock: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
    };
    return icons[iconName] || '';
  }
</script>

<div class="w-80 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
  <!-- Tab Navigation -->
  <div class="flex border-b border-sidebar-border">
    {#each tabs as tab}
      <button
        class="flex-1 px-4 py-3 text-sm font-medium transition-colors {activeTab === tab.id 
          ? 'bg-sidebar-accent text-sidebar-accent-foreground border-b-2 border-sidebar-primary' 
          : 'text-sidebar-foreground hover:bg-sidebar-accent/10'}"
        onclick={() => activeTab = tab.id}
      >
        <div class="flex items-center justify-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={getIcon(tab.icon)} />
          </svg>
          <span class="hidden sm:inline">{tab.label}</span>
        </div>
      </button>
    {/each}
  </div>
  
  <!-- Tab Content -->
  <div class="flex-1 p-4 overflow-y-auto">
    {#if activeTab === 'collections'}
      <CollectionManager {onSelectRequest} />
    {:else if activeTab === 'environments'}
      <EnvironmentManager />
    {:else if activeTab === 'history'}
      <!-- Replaced static content with HistoryManager component -->
      <HistoryManager {onSelectRequest} />
    {/if}
  </div>
</div>
