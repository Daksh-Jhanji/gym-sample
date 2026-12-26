"use client";

import { useSyncExternalStore } from "react";

const none = () => () => {};

/** Today, with 0 as Monday. The server renders Monday, then the visitor's own day takes over. */
export const useToday = () => useSyncExternalStore(none, () => (new Date().getDay() + 6) % 7, () => 0);
