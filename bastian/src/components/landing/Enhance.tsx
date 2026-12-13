"use client";

import { useEffect } from "react";
import { enhance } from "@/lib/enhance";

/** Activa la interacción de la página (ver src/lib/enhance.ts). */
export function Enhance() {
  useEffect(() => enhance(), []);
  return null;
}
