<script>
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Badge } from '$lib/components/ui/badge';
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '$lib/components/ui/dropdown-menu';
  import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '$lib/components/ui/dialog';
  import { history, clearHistory, deleteHistoryItem, getHistoryItemAsRequest } from '$lib/stores/history.js';
  
  let { onSelectRequest } = $props();
  
  let searchQuery = $state('');
  let showClearDialog = $state(false);
  
  const filteredHistory = $derived(
    $history.filter(item => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        item.method.toLowerCase().includes(query) ||
        item.url.toLowerCase().includes(query) ||
        item.status.toString().includes(query)
      );
    })
  );
  
  function getStatusColor(status) {
    if (status >= 200 && status < 300) return 'bg-green-500';
    if (status >= 300 && status < 400) return 'bg-yellow-500';
    if (status >= 400 && status < 500) return 'bg-orange-500';
    if (status >= 500) return 'bg-red-500';
    return 'bg-gray-500';
  }
  
  function getMethodColor(method) {
    const colors = {
      'GET': 'text-green-500',
      'POST': 'text-blue-500',
      'PUT': 'text-yellow-500',
      'PATCH': 'text-orange-500',
      'DELETE': 'text-red-500',
      'HEAD': 'text-purple-500',
      'OPTIONS': 'text-gray-500'
    };
    return colors[method] || 'text-gray-500';
  }
  
  function formatTimestamp(timestamp) {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return timestamp.toLocaleDateString();
  }
  
  function handleSelectHistoryItem(historyItem) {
    const request = getHistoryItemAsRequest(historyItem);
    onSelectRequest?.(request);
  }
  
  function confirmClearHistory() {
    clearHistory();
    showClearDialog = false;
  }
</script>

<div class="space-y-4">
  <div class="flex items-center justify-between">
    <h3 class="text-sm font-semibold text-sidebar-foreground">Request History</h3>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onclick={() => showClearDialog = true} class="text-destructive">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear All History
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
  
  <!-- Search -->
  {#if $history.length > 0}
    <div class="space-y-2">
      <Input 
        bind:value={searchQuery}
        placeholder="Search history..."
        class="text-sm"
      />
    </div>
  {/if}
  
  <!-- History Items -->
  <div class="space-y-2">
    {#if filteredHistory.length > 0}
      {#each filteredHistory as item}
        <div class="group border border-sidebar-border rounded-lg p-3 hover:bg-sidebar-accent/5 transition-colors">
          <div class="flex items-start justify-between">
            <button
              class="flex-1 text-left space-y-2"
              onclick={() => handleSelectHistoryItem(item)}
            >
              <!-- Request line -->
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs font-semibold {getMethodColor(item.method)} min-w-12">
                  {item.method}
                </span>
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full {getStatusColor(item.status)}"></div>
                  <span class="text-xs font-medium">{item.status}</span>
                </div>
                <span class="text-xs text-muted-foreground">{item.responseTime}ms</span>
              </div>
              
              <!-- URL -->
              <div class="text-sm text-sidebar-foreground truncate">
                {item.url}
              </div>
              
              <!-- Timestamp -->
              <div class="text-xs text-muted-foreground">
                {formatTimestamp(item.timestamp)}
              </div>
            </button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" class="opacity-0 group-hover:opacity-100">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onclick={() => handleSelectHistoryItem(item)}>
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Load Request
                </DropdownMenuItem>
                <DropdownMenuItem onclick={() => deleteHistoryItem(item.id)} class="text-destructive">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      {/each}
    {:else if searchQuery}
      <div class="text-sm text-muted-foreground p-4 text-center">
        No history items match your search.
      </div>
    {:else}
      <div class="text-sm text-muted-foreground p-4 text-center">
        No requests in history yet. Send some requests to see them here.
      </div>
    {/if}
  </div>
  
  <!-- Clear History Dialog -->
  <Dialog bind:open={showClearDialog}>
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Clear Request History</DialogTitle>
      </DialogHeader>
      <div class="space-y-4">
        <p class="text-sm text-muted-foreground">
          Are you sure you want to clear all request history? This action cannot be undone.
        </p>
        <div class="flex justify-end gap-2">
          <Button variant="outline" onclick={() => showClearDialog = false}>
            Cancel
          </Button>
          <Button variant="destructive" onclick={confirmClearHistory}>
            Clear History
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</div>
