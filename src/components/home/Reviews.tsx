"use client";

import { motion, MotionConfig } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

const Reviews = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-slate-50/70 py-16 sm:py-20 dark:bg-[#0E1420]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          description="Real needs, quick bookings and smooth rentals."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {REVIEWS.map((review) => (
            <motion.figure
              key={review.name}
              variants={fadeUp}
              className="flex h-full flex-col rounded-2xl border border-teal-900/10 bg-card p-6 shadow-sm dark:border-white/10"
            >
              <Quote className="h-6 w-6 text-green-600/60 dark:text-emerald-400/60" />

              <div
                className="mt-3 flex gap-0.5"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300 dark:text-slate-600"
                    )}
                  />
                ))}
              </div>

              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {review.comment}
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-teal-900/10 pt-4 dark:border-white/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-900 to-green-600 text-sm font-semibold text-white dark:from-teal-700 dark:to-emerald-500">
                  {review.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {review.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {review.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);

export default Reviews;