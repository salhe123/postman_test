<script>
  import { Button } from '$lib/components/ui/button';
</script>

<section class="py-24 bg-primary text-primary-foreground">
  <div class="container mx-auto px-6 text-center">
    <h2 class="text-3xl md:text-5xl font-bold text-balance mb-6">
      Ready to Transform Your Business?
    </h2>
    <p class="text-xl text-primary-foreground/80 text-pretty mb-8 max-w-2xl mx-auto leading-relaxed">
      Join thousands of successful companies who trust BusinessPro to drive their growth and innovation.
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Button variant="secondary" size="lg" class="text-lg px-8 py-6 h-auto" aria-label="Get Free Consultation">
        Get Free Consultation
        <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </Button>
      <Button variant="outline" size="lg" class="text-lg px-8 py-6 h-auto border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" aria-label="View Case Studies">
        View Case Studies
      </Button>
    </div>
  </div>
</section>
