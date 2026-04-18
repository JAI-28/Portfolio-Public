'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import AnimatedSection from '@/components/animated-section';
import ContactForm from '@/components/contact-form';
import { MapPin, Phone, Send, AtSign } from 'lucide-react';
import {
  SiGithub,
  SiLinkedin,
  SiX,
  SiStackoverflow,
  SiFacebook,
  SiInstagram,
  SiWhatsapp,
  SiDiscord,
} from 'react-icons/si';

export default function ContactSection() {
  return (
    <AnimatedSection
      id="contact"
      title="Contact"
      subtitle="Let’s build something great"
    >
      <div className="grid gap-8 lg:gap-12 md:grid-cols-2 mt-8">
        <Card className="border-muted bg-card/70 backdrop-blur h-fit">
          <CardHeader>
            <CardTitle>Send a message</CardTitle>
            <CardDescription>
              I’ll respond within 1–2 business days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        {/* Right Column: Direct Contact & Socials */}
        <div className="flex flex-col gap-10">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
              <Send className="w-6 h-6 text-primary" /> Direct Contact
            </h3>
            <div className="mt-6 flex flex-col gap-4">
              {/* Email */}
              <div className="flex items-center gap-5 bg-card/40 border border-border/50 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                <div className="w-14 h-14 shrink-0 flex items-center justify-center bg-primary/10 text-primary rounded-xl">
                  <AtSign className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">
                    Email
                  </p>
                  <p className="font-medium text-base md:text-lg truncate">
                    jayasai.nagarajan@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-5 bg-card/40 border border-border/50 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                <div className="w-14 h-14 shrink-0 flex items-center justify-center bg-primary/10 text-primary rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">
                    Phone
                  </p>
                  <p className="font-medium text-base md:text-lg truncate">
                    +91 9566540048
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-5 bg-card/40 border border-border/50 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                <div className="w-14 h-14 shrink-0 flex items-center justify-center bg-primary/10 text-primary rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">
                    Location
                  </p>
                  <p className="font-medium text-base md:text-lg truncate">
                    Chennai, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Social Presence
            </h3>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="https://github.com/JAI-28"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 flex items-center justify-center bg-card/40 border border-border/50 rounded-2xl hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
              >
                <SiGithub className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/jayasai-nagarajan"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 flex items-center justify-center bg-card/40 border border-border/50 rounded-2xl hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
              >
                <SiLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/jaisai_28/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 flex items-center justify-center bg-card/40 border border-border/50 rounded-2xl hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
              >
                <SiInstagram className="w-6 h-6" />
              </a>
              <a
                href="https://wa.me/919566540048?text=Hi%20Jayasai%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 flex items-center justify-center bg-card/40 border border-border/50 rounded-2xl hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
              >
                <SiWhatsapp className="w-6 h-6" />
              </a>
              <a
                href="https://discord.com/users/727569199949414471"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 flex items-center justify-center bg-card/40 border border-border/50 rounded-2xl hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all shadow-sm"
              >
                <SiDiscord className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
