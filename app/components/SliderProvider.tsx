"use client";
import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from "react";

type SliderContextValue = {
  active: string | null;
  setActive: Dispatch<SetStateAction<string | null>>;
};

export const SliderContext = createContext<SliderContextValue | undefined>(
  undefined,
);

type SliderProviderProps = {
  children: ReactNode;
};

export default function SliderProvider({ children }: SliderProviderProps) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <SliderContext.Provider value={{ active, setActive }}>
      {children}
    </SliderContext.Provider>
  );
}

export function useSliderContext(): SliderContextValue {
  const context = useContext(SliderContext);
  if (!context) {
    throw new Error("useSliderContext must be used within SliderProvider");
  }
  return context;
}
