export const ANCHOS = [64, 96, 128, 200, 300, 400, 600, 840, 1280] as const;
export type Ancho = (typeof ANCHOS)[number];

const esOptimizable = (src: string | null | undefined): src is string =>
  !!src && /^https?:\/\//i.test(src) && !/\.(svg|gif)(\?|$)/i.test(src);

interface OpcionesImagen {
  ancho: Ancho;
  alto?: number | null; // undefined = cuadrada, null = proporción libre
}

export function imagen(src: string | null | undefined, { ancho, alto = ancho }: OpcionesImagen): string {
  if (!esOptimizable(src)) return src ?? "";
  const params = new URLSearchParams({ u: src, w: String(ancho) });
  if (alto !== null) params.set("h", String(alto));
  return `/img?${params}`;
}

export function srcsetDe(
  src: string | null | undefined,
  anchos: readonly Ancho[] = ANCHOS,
  cuadrada = true,
): string | undefined {
  if (!esOptimizable(src)) return undefined;
  return anchos
    .map((w) => `${imagen(src, { ancho: w, alto: cuadrada ? w : null })} ${w}w`)
    .join(", ");
}