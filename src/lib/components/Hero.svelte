<script>
  import { Button } from '$lib/components/ui/button';
  import { Badge } from '$lib/components/ui/badge';
</script>

<section class="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background">
  <div class="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-5"></div>
  
  <div class="container mx-auto px-6 text-center relative z-10">
    <Badge variant="secondary" class="mb-6 text-sm px-4 py-2">
      Trusted by 10,000+ businesses worldwide
    </Badge>
    
    <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 leading-tight">
      Transform Your Business with
      <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
        Professional Solutions
      </span>
    </h1>
    
    <p class="text-xl md:text-2xl text-muted-foreground text-pretty mb-8 max-w-3xl mx-auto leading-relaxed">
      We help ambitious companies scale faster with cutting-edge technology, strategic consulting, and proven methodologies that deliver measurable results.
    </p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Button size="lg" class="text-lg px-8 py-6 h-auto" aria-label="Start Your Journey">
        Start Your Journey
        <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
        </svg>
      </Button>
      <Button variant="outline" size="lg" class="text-lg px-8 py-6 h-auto" aria-label="Watch Demo">
        Watch Demo
        <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </Button>
    </div>
    
    <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
      <div class="text-center">
        <div class="text-3xl font-bold text-primary">500+</div>
        <div class="text-sm text-muted-foreground">Projects Completed</div>
      </div>
      <div class="text-center">
        <div class="text-3xl font-bold text-primary">98%</div>
        <div class="text-sm text-muted-foreground">Client Satisfaction</div>
      </div>
      <div class="text-center">
        <div class="text-3xl font-bold text-primary">24/7</div>
        <div class="text-sm text-muted-foreground">Support Available</div>
      </div>
      <div class="text-center">
        <div class="text-3xl font-bold text-primary">5+</div>
        <div class="text-sm text-muted-foreground">Years Experience</div>
      </div>
    </div>
  </div>
</section>
