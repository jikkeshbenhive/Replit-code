import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about our programs, want to volunteer, or just want to say hello.
          </p>
        </div>
      </div>

      <Section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="font-serif text-3xl font-bold text-primary mb-6">Get in Touch</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Our team is available Monday through Friday to answer your questions. Reach out to us using the form or the contact details below.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 p-3 rounded-full text-secondary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-1">Visit Us</h3>
                    <p className="text-muted-foreground">123 Hope Street, Suite 400<br />New York, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 p-3 rounded-full text-secondary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-1">Email Us</h3>
                    <p className="text-muted-foreground">hello@proverbs.org<br />volunteers@proverbs.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 p-3 rounded-full text-secondary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-1">Call Us</h3>
                    <p className="text-muted-foreground">(555) 123-4567<br />Mon-Fri, 9am - 5pm EST</p>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 p-8 rounded-2xl border border-border">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-secondary" /> Office Hours
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 5:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 2:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border">
              <h2 className="font-serif text-3xl font-bold text-primary mb-8">Send a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-primary">First Name</label>
                    <Input placeholder="Jane" className="bg-muted/20 border-border focus:border-secondary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-primary">Last Name</label>
                    <Input placeholder="Doe" className="bg-muted/20 border-border focus:border-secondary" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary">Email Address</label>
                  <Input type="email" placeholder="jane@example.com" className="bg-muted/20 border-border focus:border-secondary" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary">Subject</label>
                  <select className="flex h-10 w-full rounded-md border border-border bg-muted/20 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-secondary">
                    <option>General Inquiry</option>
                    <option>Volunteering</option>
                    <option>Donations</option>
                    <option>Press/Media</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[150px] bg-muted/20 border-border focus:border-secondary" />
                </div>

                <Button type="submit" className="w-full bg-secondary text-primary hover:bg-secondary/90 font-bold py-6 text-lg">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
