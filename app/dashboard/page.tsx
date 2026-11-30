
"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#FFF7E6]">

      {/* Dashboard Welcome */}
      <section className="relative overflow-hidden bg-[#F5A623] px-6 py-16 md:px-12 md:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#38362F]/15" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#38362F]/15" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#38362F]">
              Client Dashboard
            </p>

            <h1
              className="mb-4 text-4xl font-normal text-[#38362F] md:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Welcome back!
            </h1>

            <p className="max-w-xl text-sm leading-7 text-[#38362F]/80 md:text-base">
              Your personal space to follow projects, manage appointments,
              and stay connected with our design team.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-[#38362F] px-6 py-4 text-xs font-medium uppercase tracking-widest text-white transition hover:bg-[#514D43]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Overview */}
      <section className="px-6 py-12 md:px-12 md:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8">
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#A66C17]">
              Your Workspace
            </p>
            <h2
              className="text-3xl text-[#38362F] md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dashboard Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "My Projects",
                value: "02",
                detail: "View your design projects",
              },
              {
                title: "Appointments",
                value: "01",
                detail: "Your upcoming consultations",
              },
              {
                title: "Messages",
                value: "03",
                detail: "Messages awaiting your reply",
              },
              {
                title: "My Profile",
                value: "",
                detail: "Manage your account details",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group border border-[#E1DBD0] bg-[#FBF9F4] p-6 transition-all duration-300 hover:border-[#F5A623] hover:shadow-lg"
              >
                <div className="mb-8 flex justify-end">
                  <ArrowRight className="h-4 w-4 text-[#D99520] transition-transform group-hover:translate-x-1" />
                </div>

                <h3 className="mb-2 text-sm font-medium text-[#38362F]">
                  {item.title}
                </h3>

                {item.value && (
                  <p
                    className="mb-2 text-4xl text-[#38362F]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.value}
                  </p>
                )}

                <p className="text-xs leading-5 text-[#716D63]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* My Projects */}
      <section id="projects" className="px-6 pb-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#A66C17]">
                Track Your Journey
              </p>
              <h2
                className="text-3xl text-[#38362F] md:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                My Projects
              </h2>
            </div>

            <a
              href="/contact"
              className="hidden items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#A66C17] transition hover:text-[#38362F] sm:inline-flex"
            >
              New Project <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              {
                name: "Living Room Renovation",
                type: "Residential Interior",
                status: "In Progress",
                progress: 65,
                date: "Expected completion · Dec 2026",
                image: "photo-1600210492486-724fe5c67fb0",
              },
              {
                name: "Bedroom Interior Design",
                type: "Residential Interior",
                status: "Planning",
                progress: 25,
                date: "Project started · Nov 2026",
                image: "photo-1616486338812-3dadae4b4ace",
              },
            ].map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group overflow-hidden border border-[#E1DBD0] bg-[#FBF9F4] transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1000&q=80`}
                    alt={project.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute right-4 top-4 bg-[#F5A623] px-4 py-2 text-[10px] uppercase tracking-wider text-[#38362F]">
                    {project.status}
                  </span>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#A66C17]">
                    {project.type}
                  </p>

                  <h3
                    className="mb-5 text-2xl text-[#38362F]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.name}
                  </h3>

                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="text-[#716D63]">Project Progress</span>
                    <span className="font-medium text-[#A66C17]">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden bg-[#E5E0D5]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-[#F5A623]"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E1DBD0] pt-5">
                    <span className="text-xs text-[#716D63]">
                      {project.date}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#D99520] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Appointments */}
      <section className="bg-[#F5EBD5] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#A66C17]">
                Stay On Schedule
              </p>
              <h2
                className="text-3xl text-[#38362F] md:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Upcoming Appointments
              </h2>
            </div>

            <a
              href="/contact"
              className="hidden items-center gap-2 text-xs uppercase tracking-wider text-[#A66C17] transition hover:text-[#38362F] sm:inline-flex"
            >
              Book a Visit <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="border border-[#DDD5C7] bg-[#FBF9F4]">
            <div className="grid grid-cols-1 md:grid-cols-[150px_1fr_auto]">

              <div className="flex flex-col items-center justify-center bg-[#F5A623] px-6 py-8 text-center text-[#38362F]">
                <span className="text-xs uppercase tracking-[0.2em]">
                  December
                </span>
                <span
                  className="text-6xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  08
                </span>
                <span className="mt-1 text-xs">
                  Tuesday
                </span>
              </div>

              <div className="flex flex-col justify-center px-7 py-7">
                <span className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#A66C17]">
                  Design Consultation
                </span>
                <h3
                  className="mb-3 text-2xl text-[#38362F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Initial Design Meeting
                </h3>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#716D63]">
                  <span>08 December 2026</span>
                  <span>11:00 AM</span>
                </div>
              </div>

              <div className="flex items-center px-7 pb-6 md:pb-0">
                <span className="border border-[#F5A623] px-5 py-3 text-[10px] uppercase tracking-wider text-[#A66C17]">
                  Upcoming
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8">
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#A66C17]">
              Project Updates
            </p>
            <h2
              className="text-3xl text-[#38362F] md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Recent Activity
            </h2>
          </div>

          <div className="border border-[#E1DBD0] bg-[#FBF9F4] p-6 md:p-9">
            {[
              {
                title: "Design concept shared",
                description: "Your initial design concept is ready for review.",
                date: "November 27, 2026",
              },
              {
                title: "Site visit completed",
                description: "Our team has completed the initial site assessment.",
                date: "November 24, 2026",
              },
              {
                title: "Project consultation confirmed",
                description: "Your consultation appointment has been scheduled.",
                date: "November 20, 2026",
              },
            ].map((activity, index) => (
              <div key={activity.title} className="relative flex gap-5 pb-8 last:pb-0">

                <div className="relative flex flex-col items-center">
                  <div className="z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCEBCB]">
                    <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
                  </div>

                  {index !== 2 && (
                    <div className="absolute top-9 h-full w-px bg-[#DDD5C7]" />
                  )}
                </div>

                <div className="flex-1 border-b border-[#E8E2D8] pb-6 last:border-0">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-medium text-[#38362F]">
                      {activity.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-wider text-[#A66C17]">
                      {activity.date}
                    </span>
                  </div>

                  <p className="text-sm leading-6 text-[#716D63]">
                    {activity.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Designer */}
      <section className="px-6 pb-20 pt-8 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-[#F5A623] px-8 py-12 md:px-14 md:py-16">

            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#38362F]/15" />
            <div className="pointer-events-none absolute -right-8 -top-12 h-44 w-44 rounded-full border border-[#38362F]/15" />

            <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">

              <div className="max-w-xl">
                <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#38362F]">
                  We're Here to Help
                </p>

                <h2
                  className="mb-4 text-3xl text-[#38362F] md:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Let's talk about your space.
                </h2>

                <p className="text-sm leading-7 text-[#38362F]/80">
                  Have a question about your project or need an update?
                  Our design team is just a message away.
                </p>
              </div>

              <a
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#38362F] px-7 py-4 text-xs font-medium uppercase tracking-widest text-white transition hover:bg-[#514D43]"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </a>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
