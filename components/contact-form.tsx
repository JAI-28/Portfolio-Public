'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    try {
      setLoading(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
        }),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error('Failed');
      toast({
        title: 'Message sent',
        description: 'Thanks! I will reply soon.',
      });
    } catch {
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={onSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm">
        <span>Name</span>
        <input
          name="name"
          required
          className="rounded-md border border-muted bg-background px-3 py-2 outline-none ring-0 focus-visible:ring-2 focus-visible:ring-primary"
          placeholder="Your name"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          className="rounded-md border border-muted bg-background px-3 py-2 outline-none ring-0 focus-visible:ring-2 focus-visible:ring-primary"
          placeholder="you@example.com"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Message</span>
        <textarea
          name="message"
          rows={4}
          required
          className="rounded-md border border-muted bg-background px-3 py-2 outline-none ring-0 focus-visible:ring-2 focus-visible:ring-primary"
          placeholder="How can I help?"
        />
      </label>
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send message'}
        </Button>
        <span className="text-xs text-muted-foreground">
          Or email directly: jayasai.nagarajan@gmail.com
        </span>
      </div>
    </form>
  );
}
