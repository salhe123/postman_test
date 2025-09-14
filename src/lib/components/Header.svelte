<script>
  import { Button } from '$lib/components/ui/button';
  
  let { isScrolled = false } = $props();
</script>

<header class="fixed top-0 w-full z-50 transition-all duration-300 {isScrolled ? 'bg-background/95 backdrop-blur-sm border-b' : 'bg-transparent'}">
  <nav class="container mx-auto px-6 py-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-2">
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span class="text-primary-foreground font-bold text-lg">B</span>
        </div>
        <span class="text-xl font-bold text-foreground">BusinessPro</span>
      </div>
      
      <div class="hidden md:flex items-center space-x-8">
        <a href="#services" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Services">Services</a>
        <a href="#about" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="About">About</a>
        <a href="#testimonials" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Testimonials">Testimonials</a>
        <a href="#contact" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Contact">Contact</a>
      </div>
      
      <Button variant="default" class="hidden md:inline-flex" aria-label="Get Started">
        Get Started
      </Button>
      
      <!-- Mobile menu button -->
      <button class="md:hidden p-2" aria-label="Mobile menu button">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>
  </nav>
</header>
