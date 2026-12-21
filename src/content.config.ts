import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const casos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/casos" }),
  schema: z.object({
    title: z.string(),
    sector: z.enum(["Salud", "Estética", "Servicios especializados"]),
    tipo: z.enum(["Arquitectura de referencia", "Caso real"]),
    resumen: z.string(),
    contexto: z.string(),
    sistema: z.string(),
    arquitectura: z.array(z.string()).min(1),
    resultado: z.string(),
    aprendizajes: z.array(z.string()).min(1),
    orden: z.number().int().default(0),
    destacado: z.boolean().default(false),
  }),
});

export const collections = { casos };
