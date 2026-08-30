"use client";

import * as React from "react";

/** Simula um carregamento curto para exibir skeletons na demo. */
export function useLoading(ms = 550) {
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return loading;
}
