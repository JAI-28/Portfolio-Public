'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

declare global {
  interface Window {
    grecaptcha: {
      enterprise: {
        ready: (cb: () => void) => void;
        execute: (
          siteKey: string,
          options: { action: string }
        ) => Promise<string>;
      };
    };
  }
}

export default function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    try {
      setLoading(true);

      const token = await new Promise<string>((resolve) => {
        window.grecaptcha.enterprise.ready(async () => {
          const t = await window.grecaptcha.enterprise.execute(
            '6LeKQ74sAAAAAORoko81P1mGmULryo1rmau8NJUn',
            { action: 'contact_form' }
          );
          resolve(t);
        });
      });

      const res = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          token: token,
        }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed to send message');
      toast({
        title: 'Message sent',
        description: 'Thanks! I will reply soon.',
      });
    } catch (error: any) {
      toast({
        title: 'Something went wrong',
        description: error.message || 'Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={onSubmit} className="grid gap-5">
      <div className="grid gap-1.5 text-base">
        <label htmlFor="name" className="font-medium text-foreground/80">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="rounded-lg border border-border bg-background/50 px-3 py-2.5 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary hover:border-primary/50 shadow-sm"
          placeholder="Your name"
        />
      </div>
      <div className="grid gap-1.5 text-base">
        <label htmlFor="email" className="font-medium text-foreground/80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="rounded-lg border border-border bg-background/50 px-3 py-2.5 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary hover:border-primary/50 shadow-sm"
          placeholder="you@example.com"
        />
      </div>
      <div className="grid gap-1.5 text-base">
        <label htmlFor="message" className="font-medium text-foreground/80">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="rounded-lg border border-border bg-background/50 px-3 py-2.5 outline-none transition-all 
            focus:border-primary focus:ring-1 focus:ring-primary hover:border-primary/50 shadow-sm resize-none
            placeholder:text-gray-400"
          placeholder="How can I help?"
        />
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto shadow-md group transition-all duration-300"
        >
          {loading ? (
            'Sending…'
          ) : (
            <span className="flex items-center gap-2">
              Send Message
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          )}
        </Button>
        <span className="text-sm text-muted-foreground mt-2 sm:mt-0">
          Usually replies within 24 hours.
        </span>
      </div>
    </form>
  );
}
