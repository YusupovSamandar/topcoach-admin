import { ReactNode } from "react";

export type ResourceFilterType<T> = Partial<Record<keyof T, ReactNode>>;
