import {
  ZapIcon,
  ShieldCheckIcon,
  BarChart3Icon,
  GlobeIcon,
  LayersIcon,
  SparklesIcon,
  CheckIcon,
  ArrowRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const features = [
  { icon: ZapIcon, title: "Lightning Fast", description: "Built on edge infrastructure for sub-100ms response times globally." },
  { icon: ShieldCheckIcon, title: "Enterprise Security", description: "SOC 2 compliant with end-to-end encryption and SSO support." },
  { icon: BarChart3Icon, title: "Advanced Analytics", description: "Real-time dashboards and custom reports to track every metric." },
  { icon: GlobeIcon, title: "Global CDN", description: "Content delivered from 200+ edge locations worldwide." },
  { icon: LayersIcon, title: "API First", description: "RESTful and GraphQL APIs with comprehensive documentation." },
  { icon: SparklesIcon, title: "AI Powered", description: "Smart suggestions and automations powered by machine learning." },
];

const plans = [
  { name: "Starter", price: "$19", period: "/mo", description: "For individuals and small projects", features: ["5 projects", "10GB storage", "Basic analytics", "Email support"], highlighted: false },
  { name: "Pro", price: "$49", period: "/mo", description: "For growing teams and businesses", features: ["Unlimited projects", "100GB storage", "Advanced analytics", "Priority support", "Custom domains", "Team collaboration"], highlighted: true },
  { name: "Enterprise", price: "$149", period: "/mo", description: "For large organizations", features: ["Everything in Pro", "Unlimited storage", "SSO & SAML", "Dedicated account manager", "SLA guarantee", "Custom integrations"], highlighted: false },
];

export default function SaasLandingPage() {
  return (
    <div className="app-page flex flex-col gap-16">
      {/* Hero */}
      <section className="motion-page-header flex flex-col items-center gap-6 py-8 text-center">
        <Badge variant="info">New: AI-powered automations</Badge>
        <h1 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl" style={{ lineHeight: 1.1 }}>
          Build faster, ship smarter, grow bigger
        </h1>
        <p className="type-body max-w-lg text-muted-foreground">
          The all-in-one platform that helps teams build, deploy, and scale their
          applications without the infrastructure headaches.
        </p>
        <div className="flex items-center gap-3">
          <Button size="lg">
            Get Started Free
            <ArrowRightIcon data-icon="inline-end" className="size-4" />
          </Button>
          <Button variant="outline" size="lg">
            View Demo
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="flex flex-col gap-8">
        <div className="text-center">
          <h2 className="type-page-title text-foreground">
            Everything you need to scale
          </h2>
          <p className="type-page-subtitle mt-1 text-muted-foreground">
            Powerful features designed for modern development teams
          </p>
        </div>
        <div className="motion-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} size="sm">
                <CardContent className="flex flex-col gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="type-card-title text-foreground">{f.title}</h3>
                  <p className="type-body text-muted-foreground">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-8">
        <div className="text-center">
          <h2 className="type-page-title text-foreground">
            Simple, transparent pricing
          </h2>
          <p className="type-page-subtitle mt-1 text-muted-foreground">
            No hidden fees. Cancel anytime.
          </p>
        </div>
        <div className="motion-stagger grid gap-4 sm:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlighted
                  ? "ring-2 ring-primary shadow-[0_20px_50px_-20px_rgba(9,132,227,0.35)]"
                  : ""
              }
            >
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CardTitle className="type-section-title">
                    {plan.name}
                  </CardTitle>
                  {plan.highlighted && <Badge>Popular</Badge>}
                </div>
                <p className="type-caption text-muted-foreground">
                  {plan.description}
                </p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-baseline gap-1">
                  <span className="type-metric text-foreground">
                    {plan.price}
                  </span>
                  <span className="type-label text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <Separator />
                <ul className="flex flex-col gap-2">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="type-body flex items-center gap-2 text-foreground"
                    >
                      <CheckIcon className="size-4 shrink-0 text-[var(--status-success)]" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="border-t-0 bg-transparent px-4 pb-4">
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full"
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center gap-4 rounded-2xl bg-primary/5 border border-primary/15 px-6 py-12 text-center">
        <h2 className="type-page-title text-foreground">
          Ready to get started?
        </h2>
        <p className="type-body max-w-md text-muted-foreground">
          Join thousands of teams already using our platform to build better
          products faster.
        </p>
        <Button size="lg">
          Start Free Trial
          <ArrowRightIcon data-icon="inline-end" className="size-4" />
        </Button>
      </section>
    </div>
  );
}
