<script>
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '$lib/components/ui/dialog';
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '$lib/components/ui/dropdown-menu';
  import { collections, addCollection, deleteCollection, addRequestToCollection, deleteRequest } from '$lib/stores/collections.js';
  
  let { onSelectRequest } = $props();
  
  let showNewCollectionDialog = $state(false);
  let newCollectionName = $state('');
  let newCollectionDescription = $state('');
  let expandedCollections = $state(new Set(['1'])); // Default expand first collection
  
  function toggleCollection(collectionId) {
    if (expandedCollections.has(collectionId)) {
      expandedCollections.delete(collectionId);
    } else {
      expandedCollections.add(collectionId);
    }
    expandedCollections = new Set(expandedCollections);
  }
  
  function createCollection() {
    if (newCollectionName.trim()) {
      addCollection({
        name: newCollectionName.trim(),
        description: newCollectionDescription.trim(),
        requests: []
      });
      newCollectionName = '';
      newCollectionDescription = '';
      showNewCollectionDialog = false;
    }
  }
  
  function handleSelectRequest(request) {
    onSelectRequest?.(request);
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
</script>

<div class="space-y-2">
  <div class="flex items-center justify-between mb-4">
    <h3 class="text-sm font-semibold text-sidebar-foreground">Collections</h3>
    <Dialog bind:open={showNewCollectionDialog}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Collection</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div class="space-y-2">
            <Label for="collection-name">Collection Name</Label>
            <Input 
              id="collection-name"
              bind:value={newCollectionName}
              placeholder="Enter collection name"
            />
          </div>
          <div class="space-y-2">
            <Label for="collection-description">Description (optional)</Label>
            <Textarea 
              id="collection-description"
              bind:value={newCollectionDescription}
              placeholder="Enter collection description"
              rows="3"
            />
          </div>
          <div class="flex justify-end gap-2">
            <Button variant="outline" onclick={() => showNewCollectionDialog = false}>
              Cancel
            </Button>
            <Button onclick={createCollection} disabled={!newCollectionName.trim()}>
              Create Collection
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  </div>
  
  <div class="space-y-1">
    {#each $collections as collection}
      <div class="space-y-1">
        <!-- Collection Header -->
        <div class="flex items-center justify-between group">
          <button
            class="flex items-center gap-2 flex-1 p-2 rounded-lg hover:bg-sidebar-accent/10 text-left"
            onclick={() => toggleCollection(collection.id)}
          >
            <svg 
              class="w-4 h-4 transition-transform {expandedCollections.has(collection.id) ? 'rotate-90' : ''}" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <div class="flex-1">
              <div class="text-sm font-medium text-sidebar-foreground">{collection.name}</div>
              {#if collection.description}
                <div class="text-xs text-muted-foreground">{collection.description}</div>
              {/if}
            </div>
            <span class="text-xs text-muted-foreground">{collection.requests.length}</span>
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
              <DropdownMenuItem>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem class="text-destructive" onclick={() => deleteCollection(collection.id)}>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <!-- Collection Requests -->
        {#if expandedCollections.has(collection.id)}
          <div class="ml-6 space-y-1">
            {#each collection.requests as request}
              <div class="flex items-center justify-between group">
                <button
                  class="flex items-center gap-2 flex-1 p-2 rounded-lg hover:bg-sidebar-accent/10 text-left"
                  onclick={() => handleSelectRequest(request)}
                >
                  <span class="font-mono text-xs font-semibold {getMethodColor(request.method)} min-w-12">
                    {request.method}
                  </span>
                  <div class="flex-1">
                    <div class="text-sm text-sidebar-foreground">{request.name}</div>
                    <div class="text-xs text-muted-foreground truncate">{request.url}</div>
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
                    <DropdownMenuItem>
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem class="text-destructive" onclick={() => deleteRequest(collection.id, request.id)}>
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            {/each}
            
            {#if collection.requests.length === 0}
              <div class="text-xs text-muted-foreground p-2">No requests in this collection</div>
            {/if}
          </div>
        {/if}
      </div>
    {/each}
    
    {#if $collections.length === 0}
      <div class="text-sm text-muted-foreground p-4 text-center">
        No collections yet. Create your first collection to organize your requests.
      </div>
    {/if}
  </div>
</div>
