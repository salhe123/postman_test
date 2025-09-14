<script>
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '$lib/components/ui/select';
  import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '$lib/components/ui/dialog';
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '$lib/components/ui/dropdown-menu';
  import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { environments, activeEnvironment, addEnvironment, deleteEnvironment, addVariable, updateVariable, deleteVariable } from '$lib/stores/environments.js';
  
  let showNewEnvironmentDialog = $state(false);
  let newEnvironmentName = $state('');
  let selectedEnvironmentId = $state(null);
  
  let currentEnvironment = $state(null);
  
  $effect(() => {
    if ($activeEnvironment && !selectedEnvironmentId) {
      selectedEnvironmentId = $activeEnvironment;
    }
  });
  
  $effect(() => {
    if (selectedEnvironmentId) {
      currentEnvironment = $environments.find(env => env.id === selectedEnvironmentId);
    }
  });
  
  function createEnvironment() {
    const name = newEnvironmentName.trim();
    if (name) {
      addEnvironment({
        name: name,
        variables: [{ key: '', value: '', enabled: true }]
      });
      newEnvironmentName = '';
      showNewEnvironmentDialog = false;
    }
  }
  
  function selectEnvironment(environmentId) {
    selectedEnvironmentId = environmentId;
    activeEnvironment.set(environmentId);
  }
  
  function addNewVariable() {
    if (currentEnvironment) {
      addVariable(currentEnvironment.id, { key: '', value: '', enabled: true });
    }
  }
  
  function removeVariable(index) {
    if (currentEnvironment) {
      deleteVariable(currentEnvironment.id, index);
    }
  }
  
  function updateVariableField(index, field, value) {
    if (currentEnvironment) {
      updateVariable(currentEnvironment.id, index, { [field]: value });
    }
  }
</script>

<div class="space-y-4">
  <div class="flex items-center justify-between">
    <h3 class="text-sm font-semibold text-sidebar-foreground">Environments</h3>
    <Dialog bind:open={showNewEnvironmentDialog}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Environment</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div class="space-y-2">
            <Label for="environment-name">Environment Name</Label>
            <Input 
              id="environment-name"
              bind:value={newEnvironmentName}
              placeholder="e.g., Development, Staging, Production"
            />
          </div>
          <div class="flex justify-end gap-2">
            <Button variant="outline" onclick={() => showNewEnvironmentDialog = false}>
              Cancel
            </Button>
            <Button onclick={createEnvironment} disabled={!newEnvironmentName.trim()}>
              Create Environment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  </div>
  
  <!-- Environment Selector -->
  {#if $environments.length > 0}
    <div class="space-y-2">
      <Label>Active Environment</Label>
      <!-- Create custom Select component with callback prop instead of deprecated on:valuechange -->
      <div class="relative">
        <Select value={selectedEnvironmentId}>
          <SelectTrigger>
            <SelectValue placeholder="Select environment" />
          </SelectTrigger>
          <SelectContent>
            {#each $environments as environment}
              <SelectItem value={environment.id} onclick={() => selectEnvironment(environment.id)}>
                <div class="flex items-center gap-2">
                  <span>{environment.name}</span>
                  {#if environment.id === $activeEnvironment}
                    <Badge variant="secondary" class="text-xs">Active</Badge>
                  {/if}
                </div>
              </SelectItem>
            {/each}
          </SelectContent>
        </Select>
      </div>
    </div>
  {/if}
  
  <!-- Environment Variables -->
  {#if currentEnvironment}
    <Card>
      <CardHeader>
        <div class="flex items-center justify-between">
          <CardTitle class="text-base">{currentEnvironment.name} Variables</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                Duplicate Environment
              </DropdownMenuItem>
              <DropdownMenuItem>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                Export Environment
              </DropdownMenuItem>
              <DropdownMenuItem class="text-destructive" onclick={() => deleteEnvironment(currentEnvironment.id)}>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete Environment
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent class="space-y-3">
        {#each currentEnvironment.variables as variable, index}
          <div class="flex gap-2 items-center">
            <input 
              type="checkbox" 
              checked={variable.enabled}
              onchange={(e) => updateVariableField(index, 'enabled', e.target.checked)}
              class="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
            />
            <Input 
              value={variable.key}
              oninput={(e) => updateVariableField(index, 'key', e.target.value)}
              placeholder="Variable name" 
              class="flex-1"
            />
            <Input 
              value={variable.value}
              oninput={(e) => updateVariableField(index, 'value', e.target.value)}
              placeholder="Variable value" 
              class="flex-1"
            />
            <Button 
              variant="ghost" 
              size="sm" 
              onclick={() => removeVariable(index)}
              class="text-destructive hover:text-destructive"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          </div>
        {/each}
        
        <Button variant="outline" onclick={addNewVariable} class="w-full">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Variable
        </Button>
        
        {#if currentEnvironment.variables.length > 0}
          <div class="mt-4 p-3 bg-muted rounded-lg">
            <h4 class="text-sm font-medium text-foreground mb-2">Usage Example:</h4>
            <div class="text-xs text-muted-foreground space-y-1">
              <div>Use variables in your requests with double curly braces:</div>
              <div class="font-mono bg-background p-2 rounded">
                {{baseUrl}}/users
              </div>
              <div class="font-mono bg-background p-2 rounded">
                Authorization: Bearer {{apiKey}}
              </div>
            </div>
          </div>
        {/if}
      </CardContent>
    </Card>
  {:else}
    <div class="text-sm text-muted-foreground p-4 text-center">
      No environments configured. Create your first environment to manage variables.
    </div>
  {/if}
</div>
