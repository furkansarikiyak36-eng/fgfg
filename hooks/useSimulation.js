import { useState } from "react";
import { BRANDS } from "../data/brands.js";

export function useSimulation() {
  const [simEnabled, setSimEnabled] = useState(false);
  const [simState, setSimState] = useState(null);

  const resetSim = () => {
    setSimEnabled(false);
    setSimState(null);
  };

  const applySim = (brandId, data) => {
    setSimState({ brandId, data });
    setSimEnabled(true);
  };

  const effectiveBrands = simEnabled && simState
    ? BRANDS.map(b => b.id === simState.brandId ? simState.data : b)
    : BRANDS;

  return { simEnabled, simState, setSimEnabled, setSimState, resetSim, applySim, effectiveBrands };
}
