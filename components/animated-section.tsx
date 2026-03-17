'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

type Props = PropsWithChildren<{
  id?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}>;

export default function AnimatedSection({
  id,
  title,
  subtitle,
  className,
  children,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      {(title || subtitle) && (
        <div className="mb-6">
          {title ? (
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="text-pretty text-2xl font-semibold md:text-3xl"
            >
              {title}
            </motion.h2>
          ) : null}
          {subtitle ? (
            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.4 }}
              className="mt-1 text-muted-foreground"
            >
              {subtitle}
            </motion.p>
          ) : null}
        </div>
      )}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn('w-full', className)}
      >
        {children}
      </motion.div>
    </section>
  );
}
