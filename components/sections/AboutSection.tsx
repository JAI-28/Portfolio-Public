'use client';

import AnimatedSection from '@/components/animated-section';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <AnimatedSection
      id="about"
      title="About Me"
      subtitle="A brief summary of my background"
    >
      <Card className="border-muted bg-card/50 backdrop-blur">
        <CardContent className="p-6 md:p-8 space-y-5">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I&apos;m a full-stack developer with{' '}
            <strong>3+ years of experience</strong> building web applications
            using <strong>MERN stack</strong>. I focus on writing clean,
            maintainable code and delivering production-ready systems.
          </p>

          <p className="text-lg leading-relaxed text-muted-foreground">
            Currently, I’m working at{' '}
            <strong>Adglobal360 India Pvt. Ltd</strong> as a
            <strong> Delivery Engineer</strong>, focusing on scalable backend
            systems, microservices, and API development for high-traffic
            production environments.
          </p>

          <div className="grid md:grid-cols-2 gap-4 pt-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">
                MERN Stack Expertise
              </h4>
              <p className="text-sm text-muted-foreground">
                Strong experience in MongoDB, Express, React, and Node.js for
                building end-to-end applications with clean architecture.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">
                System Architecture
              </h4>
              <p className="text-sm text-muted-foreground">
                Design of scalable backend systems, REST APIs, and modular
                structures with focus on performance and maintainability.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">Integrations</h4>
              <p className="text-sm text-muted-foreground">
                Experience with third-party integrations including Wix, OAuth
                authentication, webhooks, and secure JWT-based flows.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">
                Cloud & Deployment
              </h4>
              <p className="text-sm text-muted-foreground">
                Hands-on with AWS (EC2, S3), containerization using Podman, and
                deploying scalable full-stack applications.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">
                Performance Optimization
              </h4>
              <p className="text-sm text-muted-foreground">
                Focus on optimizing frontend rendering, backend queries, and
                improving application responsiveness under load.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg bg-secondary/50 border border-border/50"
            >
              <h4 className="font-semibold text-primary mb-2">
                Problem Solving
              </h4>
              <p className="text-sm text-muted-foreground">
                Strong interest in algorithms and system design, continuously
                improving problem-solving skills and coding efficiency.
              </p>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </AnimatedSection>
  );
}
