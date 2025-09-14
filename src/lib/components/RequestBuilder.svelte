<script>
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '$lib/components/ui/select';
  import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';
  import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { environments, activeEnvironment, resolveVariables } from '$lib/stores/environments.js';
  import { addToHistory } from '$lib/stores/history.js';
  
  let { onResponse, request = null } = $props();
  
  let requestMethod = $state('GET');
  let requestUrl = $state('{{baseUrl}}/users');
  let headers = $state([{ key: 'Authorization', value: 'Bearer {{apiKey}}', enabled: true }]);
  let queryParams = $state([{ key: '', value: '', enabled: true }]);
  let requestBody = $state('');
  let bodyType = $state('json');
  let isLoading = $state(false);
  
  let activeEnv = $state(null);
  let resolvedUrl = $state('');
  let resolvedHeaders = $state([]);
  
  const derivedActiveEnv = $derived($environments.find(env => env.id === $activeEnvironment));
  const derivedResolvedUrl = $derived(derivedActiveEnv ? resolveVariables(requestUrl, derivedActiveEnv.variables) : requestUrl);
  const derivedResolvedHeaders = $derived(derivedActiveEnv ? headers.map(header => ({
    ...header,
    value: resolveVariables(header.value, derivedActiveEnv.variables)
  })) : headers);
  
  $effect(() => {
    activeEnv = derivedActiveEnv;
    resolvedUrl = derivedResolvedUrl;
    resolvedHeaders = derivedResolvedHeaders;
  });
  
  $effect(() => {
    if (request) {
      requestMethod = request.method;
      requestUrl = request.url;
      headers = request.headers.length > 0 ? request.headers : [{ key: '', value: '', enabled: true }];
      queryParams = request.params.length > 0 ? request.params : [{ key: '', value: '', enabled: true }];
      requestBody = request.body;
      bodyType = request.bodyType;
    }
  });
  
  const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];
  const bodyTypes = [
    { value: 'json', label: 'JSON' },
    { value: 'form', label: 'Form Data' },
    { value: 'raw', label: 'Raw Text' },
    { value: 'none', label: 'None' }
  ];
  
  function addHeader() {
    headers = [...headers, { key: '', value: '', enabled: true }];
  }
  
  function removeHeader(index) {
    headers = headers.filter((_, i) => i !== index);
  }
  
  function addQueryParam() {
    queryParams = [...queryParams, { key: '', value: '', enabled: true }];
  }
  
  function removeQueryParam(index) {
    queryParams = queryParams.filter((_, i) => i !== index);
  }
  
  function hasVariables(text) {
    return text && text.includes('{{') && text.includes('}}');
  }
  
  async function sendRequest() {
    isLoading = true;
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock response data
    const mockResponse = {
      status: 200,
      statusText: 'OK',
      responseTime: Math.floor(Math.random() * 500) + 100,
      size: 1234,
      contentType: 'application/json',
      body: JSON.stringify({
        users: [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ],
        total: 2,
        page: 1
      }),
      headers: [
        { name: 'Content-Type', value: 'application/json' },
        { name: 'Content-Length', value: '1234' },
        { name: 'Server', value: 'nginx/1.18.0' },
        { name: 'Date', value: new Date().toUTCString() }
      ],
      cookies: [
        { name: 'session_id', value: 'abc123def456' },
        { name: 'user_pref', value: 'dark_mode=true' }
      ]
    };
    
    const requestData = {
      method: requestMethod,
      url: resolvedUrl,
      headers: resolvedHeaders.filter(h => h.enabled),
      params: queryParams.filter(p => p.enabled),
      body: requestBody,
      bodyType: bodyType
    };
    
    addToHistory(requestData, mockResponse);
    
    isLoading = false;
    onResponse?.(mockResponse);
    console.log('[v0] Request sent with resolved variables:', requestData);
  }
</script>

<div class="space-y-6">
  <!-- Request URL Section -->
  <Card>
    <CardContent class="p-6">
      <div class="flex gap-2">
        <Select bind:value={requestMethod}>
          <SelectTrigger class="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {#each httpMethods as method}
              <SelectItem value={method}>
                <span class="font-mono text-sm {method === 'GET' ? 'text-green-500' : 
                  method === 'POST' ? 'text-blue-500' : 
                  method === 'PUT' ? 'text-yellow-500' : 
                  method === 'DELETE' ? 'text-red-500' : 'text-gray-500'}">
                  {method}
                </span>
              </SelectItem>
            {/each}
          </SelectContent>
        </Select>
        
        <div class="flex-1 space-y-1">
          <Input 
            bind:value={requestUrl} 
            placeholder="Enter request URL" 
            class="w-full"
          />
          <!-- Show resolved URL preview when variables are used -->
          {#if hasVariables(requestUrl) && activeEnv}
            <div class="text-xs text-muted-foreground">
              <span class="font-medium">Resolved:</span> 
              <span class="font-mono">{resolvedUrl}</span>
            </div>
          {/if}
        </div>
        
        <Button onclick={sendRequest} disabled={isLoading} class="px-8">
          {#if isLoading}
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
          {:else}
            Send
          {/if}
        </Button>
      </div>
      
      <!-- Show active environment indicator -->
      {#if activeEnv}
        <div class="mt-3 flex items-center gap-2">
          <Badge variant="secondary" class="text-xs">
            <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            {activeEnv.name}
          </Badge>
          <span class="text-xs text-muted-foreground">
            {activeEnv.variables.filter(v => v.enabled).length} variables available
          </span>
        </div>
      {/if}
    </CardContent>
  </Card>
  
  <!-- Request Configuration Tabs -->
  <Tabs value="params" class="w-full">
    <TabsList class="grid w-full grid-cols-4">
      <TabsTrigger value="params">Params</TabsTrigger>
      <TabsTrigger value="headers">Headers</TabsTrigger>
      <TabsTrigger value="body">Body</TabsTrigger>
      <TabsTrigger value="auth">Auth</TabsTrigger>
    </TabsList>
    
    <!-- Query Parameters Tab -->
    <TabsContent value="params" class="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle class="text-lg">Query Parameters</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          {#each queryParams as param, index}
            <div class="flex gap-2 items-center">
              <input 
                type="checkbox" 
                bind:checked={param.enabled}
                class="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
              />
              <Input 
                bind:value={param.key} 
                placeholder="Key" 
                class="flex-1"
              />
              <Input 
                bind:value={param.value} 
                placeholder="Value (use {{variable}} for env vars)" 
                class="flex-1"
              />
              <Button 
                variant="ghost" 
                size="sm" 
                onclick={() => removeQueryParam(index)}
                class="text-destructive hover:text-destructive"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </Button>
            </div>
          {/each}
          <Button variant="outline" onclick={addQueryParam} class="w-full">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Parameter
          </Button>
        </CardContent>
      </Card>
    </TabsContent>
    
    <!-- Headers Tab -->
    <TabsContent value="headers" class="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle class="text-lg">Headers</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          {#each headers as header, index}
            <div class="space-y-2">
              <div class="flex gap-2 items-center">
                <input 
                  type="checkbox" 
                  bind:checked={header.enabled}
                  class="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
                />
                <Input 
                  bind:value={header.key} 
                  placeholder="Header name" 
                  class="flex-1"
                />
                <Input 
                  bind:value={header.value} 
                  placeholder="Header value (use {{variable}} for env vars)" 
                  class="flex-1"
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onclick={() => removeHeader(index)}
                  class="text-destructive hover:text-destructive"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </Button>
              </div>
              <!-- Show resolved header value preview -->
              {#if hasVariables(header.value) && activeEnv && header.enabled}
                <div class="ml-6 text-xs text-muted-foreground">
                  <span class="font-medium">Resolved:</span> 
                  <span class="font-mono">{resolveVariables(header.value, activeEnv.variables)}</span>
                </div>
              {/if}
            </div>
          {/each}
          <Button variant="outline" onclick={addHeader} class="w-full">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Header
          </Button>
        </CardContent>
      </Card>
    </TabsContent>
    
    <!-- Body Tab -->
    <TabsContent value="body" class="space-y-4">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <CardTitle class="text-lg">Request Body</CardTitle>
            <Select bind:value={bodyType}>
              <SelectTrigger class="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {#each bodyTypes as type}
                  <SelectItem value={type.value}>{type.label}</SelectItem>
                {/each}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {#if bodyType !== 'none'}
            <div class="space-y-2">
              <Label for="request-body">Body Content</Label>
              <Textarea 
                id="request-body"
                bind:value={requestBody}
                placeholder={bodyType === 'json' ? '{\n  "key": "value",\n  "apiKey": "{{apiKey}}"\n}' : 
                  bodyType === 'form' ? 'key1=value1&key2={{variable}}' : 
                  'Enter raw text here... Use {{variable}} for environment variables'}
                class="min-h-40 font-mono text-sm"
              />
            </div>
          {:else}
            <div class="text-center py-8 text-muted-foreground">
              No body content for this request
            </div>
          {/if}
        </CardContent>
      </Card>
    </TabsContent>
    
    <!-- Auth Tab -->
    <TabsContent value="auth" class="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle class="text-lg">Authorization</CardTitle>
        </CardHeader>
        <CardContent>
          <div class="text-center py-8 text-muted-foreground">
            Authentication options coming soon...
          </div>
        </CardContent>
      </Card>
    </TabsContent>
  </Tabs>
</div>
