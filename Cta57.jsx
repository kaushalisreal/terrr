"use client";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import React from "react";

export function Cta57() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto w-full max-w-lg text-center">
          <h1>
            <motion.span
              initial={{ x: "-50%" }}
              animate={{ x: "0%" }}
              transition={{ type: "spring", bounce: 0 }}
              className="heading-h1 block font-bold"
            >
              Unleash your creativity
            </motion.span>
          </h1>
          <h1>
            <motion.span
              initial={{ x: "50%" }}
              animate={{ x: "0%" }}
              transition={{ type: "spring", bounce: 0 }}
              className="heading-h1 mb-5 block font-bold md:mb-6"
            >
              With AI art
            </motion.span>
          </h1>
          <p className="text-medium">
            Transform your artistic vision into stunning digital masterpieces
            with our innovative platform.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="Join now">Join now</Button>
            <Button title="Learn more" variant="secondary">
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
