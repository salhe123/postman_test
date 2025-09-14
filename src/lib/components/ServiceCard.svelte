<script>
  import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '$lib/components/ui/card';
  
  let { title, description, icon, colorClass = "primary" } = $props();
</script>

<Card class="group hover:shadow-lg transition-all duration-300 border-0 bg-background">
  <CardHeader>
    <div class="w-12 h-12 bg-{colorClass}/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-{colorClass}/20 transition-colors">
      {@html icon}
    </div>
    <CardTitle class="text-xl">{title}</CardTitle>
    <CardDescription class="text-base leading-relaxed">
      {description}
    </CardDescription>
  </CardHeader>
</Card>
