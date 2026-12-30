import { CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, Input } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';

export function AboutPage() {
  return (
    <CustomerLayout>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="primary">About HAPTECH DIGITAL</Badge>
          <h1 className="font-display text-3xl font-extrabold text-[#172033] sm:text-4xl">
            Digital Products. Smarter Solutions. Better Possibilities.
          </h1>
          <p className="text-base leading-relaxed text-[#64748B]">
            HAPTECH DIGITAL is a single-seller digital products marketplace built for customers
            across India. We curate practical eBooks, Excel & Google Sheets dashboards, Canva kits,
            ATS resumes, and productivity planners priced transparently in INR (₹).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="p-6">
            <ShieldCheck className="h-8 w-8 text-[#5B45E8]" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#172033]">
              Built for India
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Every finance sheet, tax guide, and business toolkit is tailored for Indian workflows,
              INR formatting, and Asia/Kolkata (IST) support.
            </p>
          </Card>
          <Card className="p-6">
            <CheckCircle2 className="h-8 w-8 text-[#10B981]" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#172033]">
              Phase 1 Frontend Demo
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              This release demonstrates the complete storefront, cart, wishlist, and admin
              management workflows using local mock data.
            </p>
          </Card>
          <Card className="p-6">
            <Clock className="h-8 w-8 text-[#8066F5]" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#172033]">
              Phase 2 Roadmap
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Server-side Cashfree payments, Google Drive signed file delivery, Tamil language
              content, and Gemini/Groq AI listing automation.
            </p>
          </Card>
        </div>

        <div className="text-center">
          <Link to="/shop">
            <Button size="lg">Explore the Digital Catalogue</Button>
          </Link>
        </div>
      </div>
    </CustomerLayout>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Badge variant="primary">Customer Support</Badge>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172033]">
            Contact HAPTECH DIGITAL
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Questions about a template, bundle, or bulk business license? Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#5B45E8]" />
                <div>
                  <p className="text-sm font-bold text-[#172033]">Email Support</p>
                  <p className="text-xs text-[#64748B]">support@haptechdigital.in (Demo)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#5B45E8]" />
                <div>
                  <p className="text-sm font-bold text-[#172033]">Phone / WhatsApp</p>
                  <p className="text-xs text-[#64748B]">+91 98400 00000 (Mon–Sat, IST)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#5B45E8]" />
                <div>
                  <p className="text-sm font-bold text-[#172033]">Operations</p>
                  <p className="text-xs text-[#64748B]">Chennai, Tamil Nadu, India</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                  <h2 className="font-display text-xl font-bold text-[#172033]">
                    Message Received (Demo)
                  </h2>
                  <p className="text-sm text-[#64748B]">
                    Thank you for reaching out. In Phase 1, contact submissions are simulated locally.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input label="Your Name" required placeholder="e.g., Karthik S" />
                    <Input label="Email Address" type="email" required placeholder="you@example.in" />
                  </div>
                  <Input label="Subject" required placeholder="Question about Excel Dashboard" />
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#172033]">Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can we help?"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#5B45E8] focus:outline-none focus:ring-2 focus:ring-[#5B45E8]/20"
                    />
                  </div>
                  <Button type="submit" size="lg">
                    Send Message (Demo)
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
