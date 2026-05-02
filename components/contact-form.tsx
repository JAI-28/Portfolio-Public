'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2 } from 'lucide-react';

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
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(formData: FormData) {
    const startTime = Date.now();
    try {
      console.log('Submitting form, setting loading to true');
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

      // Reset form on success
      if (formRef.current) {
        formRef.current.reset();
      }
    } catch (error: any) {
      toast({
        title: 'Something went wrong',
        description: error.message || 'Please try again later.',
        variant: 'destructive',
      });
    } finally {
      // Ensure loading state lasts at least 800ms for visibility
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 800 - elapsed);
      setTimeout(() => {
        setLoading(false);
      }, remaining);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(new FormData(e.currentTarget));
      }}
      className="grid gap-5"
    >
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
          className="w-full sm:w-auto shadow-md group transition-all duration-300 active:scale-95 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </>
          )}
        </Button>
        <span className="text-sm text-muted-foreground mt-2 sm:mt-0">
          Usually replies within 24 hours.
        </span>
      </div>
    </form>
  );
}
