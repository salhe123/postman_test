<script>
  import { Badge } from '$lib/components/ui/badge';
  import ServiceCard from './ServiceCard.svelte';
  
  const services = [
    {
      title: "Strategic Consulting",
      description: "Get expert guidance on business strategy, market analysis, and growth planning to accelerate your success.",
      colorClass: "primary",
      icon: `<svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
      </svg>`
    },
    {
      title: "Technology Solutions",
      description: "Custom software development, system integration, and digital transformation to modernize your operations.",
      colorClass: "secondary",
      icon: `<svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
      </svg>`
    },
    {
      title: "Performance Optimization",
      description: "Streamline processes, improve efficiency, and maximize ROI through data-driven optimization strategies.",
      colorClass: "primary",
      icon: `<svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>`
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive marketing strategies including SEO, content marketing, and social media management.",
      colorClass: "secondary",
      icon: `<svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"></path>
      </svg>`
    },
    {
      title: "Security & Compliance",
      description: "Protect your business with robust security measures and ensure compliance with industry regulations.",
      colorClass: "primary",
      icon: `<svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
      </svg>`
    },
    {
      title: "Team Training",
      description: "Empower your team with comprehensive training programs and skill development initiatives.",
      colorClass: "secondary",
      icon: `<svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>`
    }
  ];
</script>

<section id="services" class="py-24 bg-muted/30">
  <div class="container mx-auto px-6">
    <div class="text-center mb-16">
      <Badge variant="outline" class="mb-4">Our Services</Badge>
      <h2 class="text-3xl md:text-5xl font-bold text-balance mb-6">
        Everything You Need to Succeed
      </h2>
      <p class="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
        From strategy to execution, we provide comprehensive solutions tailored to your business needs.
      </p>
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each services as service}
        <ServiceCard {...service} />
      {/each}
    </div>
  </div>
</section>
