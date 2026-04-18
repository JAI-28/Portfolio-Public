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
    <section
      id={id}
      className="mx-auto max-w-6xl px-4 py-12 md:py-20 scroll-mt-20"
    >
      {(title || subtitle) && (
        <div className="mb-10 text-center md:text-left">
          {title ? (
            <motion.h2
              initial={
                reduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.9, filter: 'blur(10px)' }
              }
              whileInView={
                reduceMotion
                  ? undefined
                  : { opacity: 1, scale: 1, filter: 'blur(0px)' }
              }
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
              className="text-pretty text-3xl font-bold md:text-4xl tracking-tight"
            >
              {title}
            </motion.h2>
          ) : null}
          {subtitle ? (
            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-3 text-muted-foreground text-lg"
            >
              {subtitle}
            </motion.p>
          ) : null}
        </div>
      )}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 30 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
        className={cn('w-full', className)}
      >
        {children}
      </motion.div>
    </section>
  );
}
