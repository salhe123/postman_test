<script>
// @ts-nocheck

  import Navbar from '$lib/components/Navbar.svelte';
  import Sidebar from '$lib/components/Sidebar.svelte';
  import RequestBuilder from '$lib/components/RequestBuilder.svelte';
  import ResponseViewer from '$lib/components/ResponseViewer.svelte';
  import Button from '$lib/components/ui/button/Button.svelte'; // ✅ imported Button

  let response = $state(null);
  let currentRequest = $state(null);

  function handleResponse(responseData) {
    response = responseData;
  }

  function handleSelectRequest(request) {
    currentRequest = request;
    response = null; // Clear previous response when loading new request
  }
</script>
<div class="h-screen flex flex-col bg-background">
  <Navbar />
  
  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar with onSelectRequest prop -->
    <Sidebar onSelectRequest={handleSelectRequest} />
    
    <main class="flex-1 p-6 overflow-y-auto">
      <div class="max-w-6xl mx-auto">
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-bold text-foreground">
                {currentRequest ? currentRequest.name : 'New Request'}
              </h1>
              <p class="text-muted-foreground">Configure and send HTTP requests</p>
            </div>

            <!-- Button wrapped safely for nested usage -->
            <Button variant="outline" asChild>
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Save Request
              </span>
            </Button>
          </div>
          
          <!-- Pass currentRequest to RequestBuilder -->
          <RequestBuilder onResponse={handleResponse} request={currentRequest} />
          
          <div class="space-y-4">
            <h2 class="text-xl font-semibold text-foreground">Response</h2>
            <ResponseViewer {response} />
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
