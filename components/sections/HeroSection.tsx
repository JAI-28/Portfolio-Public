'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Typewriter from 'typewriter-effect';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar';

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16 min-h-[calc(100vh-64px)]"
    >
      <div className="grid items-center gap-8 lg:gap-12 md:grid-cols-12 min-h-[60vh]">
        <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center">
          <motion.h1
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-pretty text-3xl font-semibold leading-tight md:text-5xl"
          >
            Hi I&apos;m Jayasai Nagarajan
            <Typewriter
              options={{
                strings: [
                  'Full Stack Developer',
                  'PC Builder',
                  'The Server Guy',
                  'Casual Gamer',
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </motion.h1>
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="mt-6 max-w-2xl text-balance text-muted-foreground text-lg md:text-xl leading-relaxed"
          >
            <>
              I am a Full Stack Web Developer with expertise in building
              dynamic, user-friendly applications using modern frontend and
              backend technologies. I focus on creating efficient, scalable, and
              high-quality solutions.
            </>
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" className="text-base" asChild>
              <a href="#contact">Get in touch</a>
            </Button>
            <Button variant="secondary" size="lg" className="text-base" asChild>
              <a href="/Jayasai_Nagarajan.pdf" download>
                Get Resume
              </a>
            </Button>
          </div>
        </div>
        <div className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-end mt-12 md:mt-0">
          <Avatar className="w-full max-w-[320px] md:max-w-[450px] aspect-square rounded-full border-4 border-border/50 shadow-2xl relative">
            <AvatarImage
              src="/jayasai-nagarajan.webp"
              className="aspect-square rounded-full overflow-hidden w-full h-full object-cover"
              alt="Jayasai Nagarajan"
            />
          </Avatar>
        </div>
      </div>
    </section>
  );
}
