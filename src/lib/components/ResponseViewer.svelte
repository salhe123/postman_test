<script>
  import { Button } from '$lib/components/ui/button';
  import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';
  import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  
  let { response = null } = $props();
  
  function getStatusColor(status) {
    if (status >= 200 && status < 300) return 'bg-green-500';
    if (status >= 300 && status < 400) return 'bg-yellow-500';
    if (status >= 400 && status < 500) return 'bg-orange-500';
    if (status >= 500) return 'bg-red-500';
    return 'bg-gray-500';
  }
  
  function formatJson(jsonString) {
    try {
      return JSON.stringify(JSON.parse(jsonString), null, 2);
    } catch {
      return jsonString;
    }
  }
  
  function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
  }
  
  function downloadResponse() {
    if (!response) return;
    
    const blob = new Blob([response.body], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'response.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
</script>

{#if response}
  <div class="space-y-4">
    <!-- Response Status Bar -->
    <Card>
      <CardContent class="p-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full {getStatusColor(response.status)}"></div>
              <span class="font-mono text-lg font-semibold">
                {response.status} {response.statusText}
              </span>
            </div>
            
            <div class="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Time: {response.responseTime}ms</span>
              <span>Size: {response.size} bytes</span>
            </div>
          </div>
          
          <div class="flex items-center gap-2">
            <Button variant="outline" size="sm" onclick={() => copyToClipboard(response.body)}>
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </Button>
            <Button variant="outline" size="sm" onclick={downloadResponse}>
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    
    <!-- Response Content Tabs -->
    <Tabs value="body" class="w-full">
      <TabsList class="grid w-full grid-cols-3">
        <TabsTrigger value="body">Response Body</TabsTrigger>
        <TabsTrigger value="headers">Headers ({response.headers.length})</TabsTrigger>
        <TabsTrigger value="cookies">Cookies</TabsTrigger>
      </TabsList>
      
      <!-- Response Body Tab -->
      <TabsContent value="body" class="space-y-4">
        <Card>
          <CardHeader>
            <div class="flex items-center justify-between">
              <CardTitle class="text-lg">Response Body</CardTitle>
              <div class="flex items-center gap-2">
                <Badge variant="secondary">{response.contentType}</Badge>
                <Button variant="ghost" size="sm">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  Pretty
                </Button>
                <Button variant="ghost" size="sm">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Raw
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div class="bg-muted rounded-lg p-4 overflow-auto max-h-96">
              <pre class="text-sm font-mono text-foreground whitespace-pre-wrap">{formatJson(response.body)}</pre>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <!-- Response Headers Tab -->
      <TabsContent value="headers" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle class="text-lg">Response Headers</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="space-y-2">
              {#each response.headers as header}
                <div class="flex items-center justify-between py-2 px-3 bg-muted rounded-lg">
                  <div class="flex items-center gap-3">
                    <span class="font-mono text-sm font-medium text-foreground">{header.name}</span>
                    <span class="text-muted-foreground">:</span>
                    <span class="font-mono text-sm text-muted-foreground">{header.value}</span>
                  </div>
                  <Button variant="ghost" size="sm" onclick={() => copyToClipboard(`${header.name}: ${header.value}`)}>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </Button>
                </div>
              {/each}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <!-- Cookies Tab -->
      <TabsContent value="cookies" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle class="text-lg">Cookies</CardTitle>
          </CardHeader>
          <CardContent>
            {#if response.cookies && response.cookies.length > 0}
              <div class="space-y-2">
                {#each response.cookies as cookie}
                  <div class="flex items-center justify-between py-2 px-3 bg-muted rounded-lg">
                    <div class="flex items-center gap-3">
                      <span class="font-mono text-sm font-medium text-foreground">{cookie.name}</span>
                      <span class="text-muted-foreground">=</span>
                      <span class="font-mono text-sm text-muted-foreground">{cookie.value}</span>
                    </div>
                    <Button variant="ghost" size="sm" onclick={() => copyToClipboard(`${cookie.name}=${cookie.value}`)}>
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </Button>
                  </div>
                {/each}
              </div>
            {:else}
              <div class="text-center py-8 text-muted-foreground">
                No cookies in response
              </div>
            {/if}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </div>
{:else}
  <Card>
    <CardContent class="p-8">
      <div class="text-center space-y-4">
        <div class="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
          <svg class="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-semibold text-foreground mb-2">No Response Yet</h3>
          <p class="text-muted-foreground">Send a request to see the response here</p>
        </div>
      </div>
    </CardContent>
  </Card>
{/if}
