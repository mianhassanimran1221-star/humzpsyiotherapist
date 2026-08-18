import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, MessageCircle, MapPin, Clock, Star, Menu, X, Home, Activity,
  Heart, Dumbbell, Bone, Zap, Shield, CheckCircle2, Facebook,
  Calendar, Sparkles, HandHeart, Users, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast, Toaster } from "sonner";
import heroImg from "@/assets/hero.jpg";
import doctorImg from "@/assets/doctor.jpg";
import clinic1 from "@/assets/clinic1.jpg";
import clinic2 from "@/assets/clinic2.jpg";
import clinic3 from "@/assets/clinic3.jpg";
import clinic4 from "@/assets/clinic4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "+92 314 3982300";
const PHONE_RAW = "+923143982300";
const WA_LINK = "https://wa.me/923143982300";
const ADDRESS = "210L DHA Rahbar Main Blvd, Block L, DHA Rahbar Phase 2, Lahore, Pakistan";
const MAP_QUERY = encodeURIComponent(ADDRESS);
const FB_LINK = "https://facebook.com";

const services = [
  { icon: Activity, title: "General Physiotherapy", desc: "Comprehensive assessment and treatment for muscle, joint, and nerve conditions." },
  { icon: Home, title: "Home Physiotherapy", desc: "Professional care delivered to your doorstep across Lahore — anytime you need it." },
  { icon: Heart, title: "Post-Stroke Rehabilitation", desc: "Structured recovery programs to help regain movement, strength, and independence." },
  { icon: Bone, title: "Post-Surgery Recovery", desc: "Guided rehabilitation after hip replacement, orthopedic surgery, and injuries." },
  { icon: Zap, title: "Back & Spine Pain", desc: "Targeted therapy for chronic back pain, sciatica, and spinal conditions." },
  { icon: Dumbbell, title: "Mobility & Strength", desc: "Personalized exercise plans to rebuild strength, balance, and range of motion." },
  { icon: Shield, title: "Sports Injury Rehab", desc: "Return-to-sport programs for athletes recovering from injury." },
  { icon: Sparkles, title: "Pain Management", desc: "Evidence-based techniques to relieve chronic pain without medication." },
];

const whyUs = [
  { icon: HandHeart, title: "Compassionate Care", desc: "Cooperative, patient-first approach that listens and adapts to your needs." },
  { icon: Users, title: "Experienced Team", desc: "Highly qualified physiotherapist with years of clinical expertise." },
  { icon: Home, title: "Home Visits", desc: "Bringing recovery to you — comfortable, convenient, and effective." },
  { icon: Clock, title: "Available 24/7", desc: "Round-the-clock availability for emergencies and urgent care." },
  { icon: Sparkles, title: "Clean Environment", desc: "Hygienic, welcoming clinic space designed for healing." },
  { icon: CheckCircle2, title: "Personalized Plans", desc: "Custom exercise and treatment plans tailored to each patient." },
];

const reviews = [
  { name: "Anum Mehmood", quote: "Dr. Hamza is an excellent physiotherapist. He explained every exercise clearly and my backbone pain improved significantly after his sessions.", rating: 5 },
  { name: "kashaf_i_qulb", quote: "Very professional and polite. He listens carefully to every concern and makes sure you understand your treatment. Highly recommended!", rating: 5 },
  { name: "Maira Shoukat", quote: "Professional, effective, and genuinely caring. The treatment worked wonders for my condition. Thank you Dr. Hamza!", rating: 5 },
  { name: "Verified Patient", quote: "Dr. Hamza visited our home to treat my father after his stroke and hip replacement. His dedication and patience helped my father walk again. A blessing for our family.", rating: 5 },
];

const gallery = [
  { src: clinic1, alt: "Modern physiotherapy clinic interior" },
  { src: clinic2, alt: "Home physiotherapy visit session" },
  { src: clinic3, alt: "Rehabilitation equipment" },
  { src: clinic4, alt: "Physiotherapy exercise session" },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !phone || !message) {
      toast.error("Please fill in your name, phone, and message.");
      return;
    }
    const text = `Hello, I'd like to book an appointment.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`${WA_LINK}?text=${text}`, "_blank");
    toast.success("Thanks! Opening WhatsApp to complete your booking.");
    form.reset();
  };

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#home" className="flex min-w-0 items-center gap-2.5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-hero text-primary-foreground shadow-soft">
              <HandHeart className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-base font-bold leading-tight">Humza Physiotherapy</div>
              <div className="hidden text-xs text-muted-foreground sm:block">DHA Rahbar · Lahore</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">{l.label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={`tel:${PHONE_RAW}`} className="hidden items-center gap-2 rounded-full border border-border px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft md:inline-flex">
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
            <a href={`tel:${PHONE_RAW}`} aria-label="Call now" className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary md:hidden">
              <Phone className="h-5 w-5" />
            </a>
            <Button asChild size="sm" className="hidden bg-accent text-accent-foreground hover:bg-accent/90 sm:inline-flex">
              <a href="#contact"><Calendar className="mr-1.5 h-4 w-4" />Book</a>
            </Button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg text-foreground lg:hidden" aria-label="Menu">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-primary-soft hover:text-primary">{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-1 rounded-lg bg-accent px-3 py-2.5 text-center text-sm font-semibold text-accent-foreground">Book Appointment</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-gradient-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
              <Star className="h-3.5 w-3.5 fill-current" /> 5.0 rated by 250+ patients in Lahore
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Expert Physiotherapy — <span className="text-primary">at our clinic</span> or <span className="text-accent">at your home</span>.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Compassionate, evidence-based recovery care in DHA Rahbar, Lahore. Specialized in stroke rehabilitation, post-surgery recovery, and pain management. Open 24 hours.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-accent text-accent-foreground shadow-soft hover:bg-accent/90">
                <a href="#contact"><Calendar className="mr-2 h-5 w-5" />Book an Appointment</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary-soft">
                <a href={`tel:${PHONE_RAW}`}><Phone className="mr-2 h-5 w-5" />Call {PHONE}</a>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-md">
              {[
                { icon: Star, label: "5.0 ★ Rating" },
                { icon: Users, label: "250+ Patients" },
                { icon: Home, label: "Home Visits" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card px-3 py-3 text-center shadow-card">
                  <b.icon className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold leading-tight">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-hero opacity-20 blur-3xl" aria-hidden />
            <img
              src={heroImg}
              alt="Bright, modern physiotherapy clinic room at Humza Physiotherapy in DHA Rahbar, Lahore"
              width={1600}
              height={1100}
              className="w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl bg-card p-3.5 shadow-soft sm:flex">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Clock className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">Open 24 hours</div>
                <div className="text-xs text-muted-foreground">Emergency & home visits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <div className="relative">
              <img
                src={doctorImg}
                alt="Dr. Hamza, lead physiotherapist at Humza Physiotherapy Clinic"
                width={900}
                height={1100}
                loading="lazy"
                className="w-full max-w-md rounded-3xl object-cover shadow-soft"
              />
              <div className="absolute -bottom-4 -right-4 hidden rounded-2xl bg-primary p-4 text-primary-foreground shadow-soft sm:block">
                <div className="text-2xl font-bold">10+</div>
                <div className="text-xs opacity-90">Years experience</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">About</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Meet Dr. Hamza — dedicated to your recovery</h2>
            <p className="mt-4 text-muted-foreground">
              Dr. Hamza is an experienced, compassionate physiotherapist known for combining clinical expertise with genuine patient care. His approach is calm, cooperative, and thorough — patients consistently praise how clearly he explains every exercise and how patiently he listens.
            </p>
            <p className="mt-3 text-muted-foreground">
              He specializes in <strong className="text-foreground">stroke rehabilitation</strong>, <strong className="text-foreground">post-surgery recovery</strong> (including hip replacement and orthopedic rehab), and <strong className="text-foreground">mobility & strength training</strong>. Every treatment plan is personalized — because no two patients heal the same way.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Personalized exercise plans", "Home visits across Lahore", "Post-stroke & hip recovery", "Clear patient education"].map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-primary-soft/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">Services</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Comprehensive physiotherapy care</h2>
            <p className="mt-3 text-muted-foreground">From routine treatment to complex rehabilitation — delivered at our DHA Rahbar clinic or in the comfort of your home.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Card key={s.title} className="group border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">Why choose us</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Care that patients trust</h2>
            <p className="mt-3 text-muted-foreground">Based on hundreds of 5-star reviews — here's what patients say sets us apart.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w) => (
              <div key={w.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <w.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold">{w.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-gradient-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-3 md:items-center">
            <div className="md:col-span-1">
              <div className="text-sm font-semibold uppercase tracking-wider text-primary">Reviews</div>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Loved by 250+ patients</h2>
              <div className="mt-4 flex items-center gap-3">
                <div className="text-5xl font-extrabold text-primary">5.0</div>
                <div>
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                  </div>
                  <div className="text-sm text-muted-foreground">Based on 250+ reviews</div>
                </div>
              </div>
              <Button asChild variant="outline" className="mt-6 border-primary text-primary hover:bg-primary-soft">
                <a href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} target="_blank" rel="noreferrer">
                  See all reviews <ArrowRight className="ml-1.5 h-4 w-4" />
                </a>
              </Button>
            </div>
            <div className="grid gap-4 md:col-span-2 md:grid-cols-2">
              {reviews.map((r) => (
                <Card key={r.name} className="border-border bg-card p-6 shadow-card">
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">"{r.quote}"</p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">
                      {r.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-sm font-semibold">{r.name}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">Gallery</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Inside our clinic</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((g) => (
              <div key={g.alt} className="group relative overflow-hidden rounded-2xl shadow-card">
                <img src={g.src} alt={g.alt} loading="lazy" width={900} height={700} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-primary-soft/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-sm font-semibold uppercase tracking-wider text-primary">Location</div>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Visit us in DHA Rahbar</h2>
              <p className="mt-3 text-muted-foreground">Conveniently located on the Main Boulevard. Can't come in? We come to you.</p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-sm text-muted-foreground">{ADDRESS}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Plus Code: 97PG+6W Lahore</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="text-sm text-muted-foreground">Open 24 hours · 7 days a week</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a href={`tel:${PHONE_RAW}`} className="text-sm text-primary hover:underline">{PHONE}</a>
                  </div>
                </div>
              </div>

              <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`} target="_blank" rel="noreferrer">
                  <MapPin className="mr-2 h-4 w-4" /> Get Directions
                </a>
              </Button>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title="Humza Physiotherapy Clinic location"
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                className="h-80 w-full lg:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="text-sm font-semibold uppercase tracking-wider text-primary">Contact</div>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Book your appointment</h2>
              <p className="mt-3 text-muted-foreground">Fill in the form and we'll get back to you promptly. For urgent care or home visits, call us directly — we're available 24/7.</p>

              <div className="mt-6 space-y-3">
                <a href={`tel:${PHONE_RAW}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card transition-colors hover:bg-primary-soft">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground"><Phone className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">Call now</div>
                    <div className="truncate font-bold">{PHONE}</div>
                  </div>
                </a>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card transition-colors hover:bg-primary-soft">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[oklch(0.72_0.16_150)] text-white"><MessageCircle className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">WhatsApp</div>
                    <div className="truncate font-bold">Chat with us</div>
                  </div>
                </a>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4 shadow-card transition-colors hover:bg-accent/20">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground"><Home className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">Special</div>
                    <div className="truncate font-bold">Book a Home Visit</div>
                  </div>
                </a>
              </div>
            </div>

            <Card className="border-border bg-card p-6 shadow-soft sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name</label>
                  <Input id="name" name="name" required maxLength={80} placeholder="Your name" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone</label>
                    <Input id="phone" name="phone" type="tel" required maxLength={20} placeholder="+92 3XX XXXXXXX" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <Input id="email" name="email" type="email" maxLength={120} placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Reason for visit</label>
                  <Textarea id="message" name="message" required maxLength={800} rows={4} placeholder="Briefly describe your condition or reason for the appointment..." />
                </div>
                <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Calendar className="mr-2 h-5 w-5" /> Request Appointment
                </Button>
                <p className="text-center text-xs text-muted-foreground">Your details go straight to us via WhatsApp — no data stored.</p>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <HandHeart className="h-5 w-5" />
                </div>
                <div className="font-display text-lg font-bold">Humza Physiotherapy Clinic</div>
              </div>
              <p className="mt-3 max-w-sm text-sm text-background/70">Compassionate physiotherapy care in DHA Rahbar, Lahore — at our clinic or at your home. Open 24 hours.</p>
              <div className="mt-4 flex gap-2">
                <a href={FB_LINK} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-background/10 transition-colors hover:bg-primary">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-background/10 transition-colors hover:bg-primary">
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div>
              <div className="font-semibold">Quick links</div>
              <ul className="mt-3 space-y-2 text-sm text-background/70">
                {navLinks.map((l) => (
                  <li key={l.href}><a href={l.href} className="hover:text-background">{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold">Contact</div>
              <ul className="mt-3 space-y-2 text-sm text-background/70">
                <li><a href={`tel:${PHONE_RAW}`} className="hover:text-background">{PHONE}</a></li>
                <li>DHA Rahbar Phase 2, Lahore</li>
                <li>Open 24 hours</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-background/15 pt-6 text-xs text-background/60 sm:flex-row">
            <div>© {new Date().getFullYear()} Humza Physiotherapy Clinic. All rights reserved.</div>
            <div>Designed for Humza Physiotherapy Clinic</div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp — official brand mark */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full shadow-soft transition-transform hover:scale-110"
        style={{ backgroundColor: "#25D366" }}
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <path
            fill="#ffffff"
            d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.66.244-1.02 0-.058 0-.144-.03-.215-.115-.372-1.79-1.147-2.13-1.147zm-2.964 7.263c-4.615 0-8.415-3.8-8.415-8.415 0-1.834.62-3.61 1.72-5.017l-1.13-3.31 3.437 1.096a8.376 8.376 0 0 1 4.388-1.234c4.615 0 8.415 3.8 8.415 8.415 0 4.614-3.798 8.464-8.415 8.464zm0-18.462C10.487 6.006 5.892 10.6 5.892 16.15c0 1.9.514 3.687 1.464 5.286L5.5 27l5.66-1.815a10.096 10.096 0 0 0 4.977 1.293c5.55 0 10.144-4.595 10.144-10.144 0-5.55-4.593-10.328-10.142-10.328z"
          />
        </svg>
      </a>
    </div>
  );
}
