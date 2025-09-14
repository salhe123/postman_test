<script>
  import { Badge } from '$lib/components/ui/badge';
  import TestimonialCard from './TestimonialCard.svelte';
  
  const testimonials = [
    {
      quote: "BusinessPro transformed our operations completely. Their strategic approach and technical expertise helped us increase efficiency by 300% within six months.",
      name: "Sarah Johnson",
      title: "CEO, TechCorp",
      initials: "SJ",
      colorClass: "primary"
    },
    {
      quote: "The team's attention to detail and commitment to excellence is unmatched. They delivered beyond our expectations and continue to provide outstanding support.",
      name: "Michael Chen",
      title: "CTO, InnovateLab",
      initials: "MC",
      colorClass: "secondary"
    },
    {
      quote: "Working with BusinessPro was a game-changer. Their innovative solutions and professional approach helped us scale our business to new heights.",
      name: "Emily Rodriguez",
      title: "Founder, GrowthCo",
      initials: "ER",
      colorClass: "primary"
    }
  ];
</script>

<section id="testimonials" class="py-24">
  <div class="container mx-auto px-6">
    <div class="text-center mb-16">
      <Badge variant="outline" class="mb-4">Testimonials</Badge>
      <h2 class="text-3xl md:text-5xl font-bold text-balance mb-6">
        What Our Clients Say
      </h2>
      <p class="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
        Don't just take our word for it. Here's what industry leaders have to say about our work.
      </p>
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each testimonials as testimonial}
        <TestimonialCard {...testimonial} />
      {/each}
    </div>
  </div>
</section>
