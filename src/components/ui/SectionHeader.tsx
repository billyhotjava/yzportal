"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  index,
  eyebrow,
  title,
  as = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  as?: "h1" | "h2";
}) {
  const Heading = as === "h1" ? motion.h1 : motion.h2;

  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-2 text-sm font-semibold text-primary mb-3"
      >
        {index && (
          <>
            <span>{index}</span>
            <span className="w-px h-3.5 bg-primary/40" />
          </>
        )}
        <span>{eyebrow}</span>
      </motion.div>
      <Heading
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className={`font-bold text-foreground ${
          as === "h1" ? "text-3xl md:text-5xl" : "text-2xl md:text-4xl"
        }`}
      >
        {title}
      </Heading>
    </div>
  );
}
