"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import ThemeToggle from "@/components/theme-toggle"
import AnimatedSection from "@/components/animated-section"
import ProjectCard from "@/components/project-card"
import ExperienceItem from "@/components/experience-item"
import ContactForm from "@/components/contact-form"
// import BounceBall from "@/components/bouncingball"
import dynamic from "next/dynamic";
import { useState } from "react"

const ParticlesBackground = dynamic(() => import("@/components/bouncingball"), {
    ssr: false,
});

const skills = [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "AWS Cloud",
    "CI-CD Pipeline",
    "SQL",
    "REST API",
    "Jest",
    "Git",
    "Bootstrap",
    "Tailwind CSS"
]

const projects = [
    {
        title: "AI Newsletter Platform (AidaJet)",
        period: "Dec 2024 – June 2025",
        description:
            "An AI-powered newsletter automation platform that generates, schedules, and delivers personalized email campaigns.",
        tags: [
            "MERN",
            "AWS",
            "SES",
            "Redis",
            "AI Automation",
            "Content Generation",
            "Scalable Architecture",
            "Background Jobs",
            "Zoho",
            "Mailchimp"
        ],
        image: "/marketing-automation-dashboard-ui.jpg",
    },
    {
        title: "Lead Generation Software",
        period: "Jul 2023 - Dec 2023",
        description:
            "Integrated Facebook, Instagram, and LinkedIn APIs for automation and analytics. Enabled social login, sharing, and real-time updates.",
        tags: ["Facebook API", "Instagram API", "LinkedIn API"],
        image: "/social-media-analytics-charts.jpg",
    },
    {
        title: "Restaurant Website",
        period: "Jun 2022 - Sep 2022",
        description: "Dynamic restaurant website with menu management, order tracking, and responsive design.",
        tags: ["MERN", "Responsive", "E-commerce"],
        image: "/restaurant-menu-web-app.jpg",
    },
]

const experience = [
    {
        company: "Camp Automation, Chennai",
        role: "Product Developer",
        period: "Nov 2022 - Present",
        bullets: [
            "Developed scalable MERN applications and improved user engagement by 30% via frontend revamp.",
            "Integrated Meta Ads and Google Ads APIs for campaign tracking.",
            "Implemented Jest and Mocha, reducing bugs by 40%.",
            "Optimized backend queries, reducing downtime by 40%.",
            "Best Performer Award; redesign increased retention by 25%.",
        ],
    },
    {
        company: "Pom Tech, Chennai",
        role: "Software Trainee",
        period: "Jun 2022 - Nov 2022",
        bullets: [
            "Built frontend and backend features using MERN.",
            "Collaborated with designers to create responsive interfaces.",
            "Improved QA efficiency; cut bug resolution time by 40%.",
        ],
    },
    {
        company: "Adglobal360",
        role: "Delivery Engineer",
        period: "Present",
        bullets: [
            "Mint360 project: scalable API design and AWS deployment pipelines.",
            "Enhancing reliability and implementing MERN/MEAN solutions for high-traffic modules.",
        ],
    },
]

export default function HomePage() {
    const reduceMotion = useReducedMotion()
    const [isOpen, setIsOpen] = useState(false);
    return (
        <main className="min-h-dvh">
            <ParticlesBackground></ParticlesBackground>
            {/* Header */}
            <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <a href="#home" className="font-semibold tracking-tight text-balance">
                <span className="text-primary">Jayasai</span> Nagarajan
                </a>

                {/* Desktop menu */}
                <nav className="hidden md:flex items-center gap-2">
                <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#skills">Skills</a>
                <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#experience">Experience</a>
                <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#projects">Projects</a>
                <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#contact">Contact</a>
                <ThemeToggle />
                </nav>

                {/* Mobile menu button */}
                <button
                className="md:hidden flex items-center"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
                >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
                </button>
            </div>

            {/* Mobile dropdown */}
            <div
                className={`absolute md:hidden overflow-hidden transition-all duration-300 ease-in-out w-full ${
                isOpen ? "max-h-96" : "max-h-0"
                }`}
            >
                <nav className="flex flex-col items-center gap-4 px-4 pb-4 pt-2 bg-background backdrop-blur">
                    <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
                    <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#experience" onClick={() => setIsOpen(false)}>Experience</a>
                    <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
                    <a className="text-sm opacity-80 hover:opacity-100 transition-opacity" href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
                    <div className="w-10">
                        <ThemeToggle />
                    </div>
                </nav>
            </div>
            </header>

            {/* Hero */}
            <section id="home" className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
                <div className="grid items-center gap-8 md:grid-cols-5">
                    <div className="md:col-span-3">
                        <motion.h1
                            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.7 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="text-pretty text-3xl font-semibold leading-tight md:text-5xl"
                        >
                            Software Developer based in Chennai, building modern web experiences.
                        </motion.h1>
                        <motion.p
                            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.45 }}
                            className="mt-3 max-w-2xl text-balance text-muted-foreground"
                        >
                            Enthusiastic full-stack developer skilled in MERN/MEAN, passionate about emerging tech, and experienced in
                            shipping scalable, reliable products.
                        </motion.p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Button asChild>
                                <a href="#contact">Get in touch</a>
                            </Button>
                            <Button variant="secondary" asChild>
                                <a href="/Jayasai_Nagarajan.pdf" download>
                                    Download Resume
                                </a>
                            </Button>
                            <a
                                href="mailto:jayasai.nagarajan@gmail.com"
                                className="text-sm text-primary underline underline-offset-4 hover:opacity-90"
                            >
                                jayasai.nagarajan@gmail.com
                            </a>
                            <a
                                href="tel:+919566540048"
                                className="text-sm text-primary underline underline-offset-4 hover:opacity-90"
                            >
                                +91 9566540048
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <motion.div
                            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="border-muted bg-card/70 backdrop-blur">
                                <CardHeader>
                                    <CardTitle className="text-lg">At a glance</CardTitle>
                                    <CardDescription>Key strengths & recent wins</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    <p>• Frontend revamp improved engagement by 30%</p>
                                    <p>• QA + testing reduced bugs by 40%</p>
                                    <p>• Redesign increased retention by 25%</p>
                                    <p>• Backend optimization cut downtime by 40%</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <AnimatedSection id="skills" title="Skills & Badges" subtitle="Core technologies and platforms">
                <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                        <motion.span
                            key={s}
                            whileHover={reduceMotion ? undefined : { y: -2 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className={cn(
                                "rounded-full border px-3 py-1 text-xs",
                                s === "AWS" || s === "MERN" || s === "MEAN"
                                    ? "bg-primary text-primary-foreground border-transparent"
                                    : "bg-secondary text-secondary-foreground",
                            )}
                            aria-label={`Skill: ${s}`}
                        >
                            {s}
                        </motion.span>
                    ))}
                </div>
            </AnimatedSection>

            {/* Experience */}
            <AnimatedSection id="experience" title="Experience" subtitle="Impact and responsibilities">
                <div className="grid gap-4 md:grid-cols-2">
                    {experience.map((e) => (
                        <ExperienceItem key={e.company} {...e} />
                    ))}
                </div>
            </AnimatedSection>

            {/* Projects */}
            <AnimatedSection id="projects" title="Projects" subtitle="Selected work">
                <div className="grid gap-4 md:grid-cols-3">
                    {projects.map((p) => (
                        <ProjectCard key={p.title} {...p} />
                    ))}
                </div>
            </AnimatedSection>

            {/* Contact */}
            <AnimatedSection id="contact" title="Contact" subtitle="Let’s build something great">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-muted backdrop-blur">
                        <CardHeader>
                            <CardTitle>Send a message</CardTitle>
                            <CardDescription>I’ll get back within 1–2 business days.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ContactForm />
                        </CardContent>
                    </Card>
                    <Card className="border-muted bg-card/70 backdrop-blur">
                        <CardHeader>
                            <CardTitle>Details</CardTitle>
                            <CardDescription>Reach me directly</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>
                                <strong>Name:</strong> Jayasai Nagarajan
                            </p>
                            <p>
                                <strong>Title:</strong> Software Developer
                            </p>
                            <p>
                                <strong>Location:</strong> Chennai, India
                            </p>
                            <p>
                                <strong>Email:</strong>{" "}
                                <a className="text-primary underline underline-offset-4" href="mailto:jayasai.nagarajan@gmail.com">
                                    jayasai.nagarajan@gmail.com
                                </a>
                            </p>
                            <p>
                                <strong>Phone:</strong>{" "}
                                <a className="text-primary underline underline-offset-4" href="tel:+919566540048">
                                    +91 9566540048
                                </a>
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </AnimatedSection>

            <footer className="mx-auto mt-8 max-w-6xl px-4 py-10 text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} Jayasai Nagarajan. All rights reserved.
            </footer>
        </main>
    )
}
