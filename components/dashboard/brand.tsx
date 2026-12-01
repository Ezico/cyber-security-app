"use client";

import { createContext, useContext } from "react";
import { DEFAULT_BRAND, type Brand } from "./brand-shared";

export * from "./brand-shared";

const BrandContext = createContext<Brand>(DEFAULT_BRAND);
export const BrandProvider = BrandContext.Provider;
export const useBrand = () => useContext(BrandContext);
