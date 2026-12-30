/**
 * Transcendental functions that give the same bits in every browser.
 *
 * ECMAScript lets engines approximate Math.exp, log, sin, cos and `**` as they
 * like, and V8 and JavaScriptCore do disagree in the last digit. Everyone in
 * the world is decided by comparing such numbers with hashes, so a last digit
 * could one day make two people friends in Chrome and strangers in Safari.
 * These versions (after fdlibm) use only + - * / and bit patterns, which IEEE
 * 754 fixes exactly. The engine uses no others: tests/engine/exact.test.ts.
 */
const f64 = new Float64Array(1)
const u32 = new Uint32Array(f64.buffer)
f64[0] = 1
const HI = u32[1] ? 1 : 0

const LN2_HI = 6.9314718036912381649e-1
const LN2_LO = 1.90821492927058770002e-10

/** 2^k for -1022 <= k <= 1023. */
function two(k: number): number {
  u32[1 - HI] = 0
  u32[HI] = (k + 1023) << 20
  return f64[0]
}

/** Floor of the base-2 logarithm of a normal positive number. */
export function magnitude(x: number): number {
  f64[0] = x
  return (u32[HI] >>> 20) - 1023
}

export function log(x: number): number {
  if (!(x > 0)) return x === 0 ? -Infinity : NaN
  if (x === Infinity) return x
  let k = 0
  if (x < 2.2250738585072014e-308) {
    x *= 18014398509481984
    k = -54
  }
  f64[0] = x
  const hx = u32[HI]
  const m = hx & 0xfffff
  const i = (m + 0x95f64) & 0x100000
  u32[HI] = m | (i ^ 0x3ff00000)
  k += (hx >>> 20) - 1023 + (i >>> 20)
  const f = f64[0] - 1
  const s = f / (2 + f)
  const z = s * s
  const w = z * z
  const R =
    z *
      (0.666666666666673513 +
        w * (0.2857142874366239149 + w * (0.1818357216161805012 + w * 0.1479819860511658591))) +
    w * (0.3999999999940941908 + w * (0.2222219843214978396 + w * 0.1531383769920937332))
  const h = 0.5 * f * f
  return k * LN2_HI - (h - (s * (h + R) + k * LN2_LO) - f)
}

export function exp(x: number): number {
  if (x !== x) return x
  if (x > 709.782712893384) return Infinity
  if (x < -745.1332191019411) return 0
  const k = Math.round(x * 1.442695040888963387)
  const hi = x - k * LN2_HI
  const lo = k * LN2_LO
  const r = hi - lo
  const t = r * r
  const c =
    r -
    t *
      (1.66666666666666019037e-1 +
        t *
          (-2.77777777770155933842e-3 +
            t *
              (6.61375632143793436117e-5 +
                t * (-1.6533902205465251539e-6 + t * 4.13813679705723846039e-8))))
  const y = 1 - (lo - (r * c) / (2 - c) - hi)
  if (k > 1023) return y * 2 * two(k - 1)
  return k >= -1022 ? y * two(k) : y * two(k + 1000) * two(-1000)
}

/** x to the power y, for x >= 0. */
export function pow(x: number, y: number): number {
  if (y === 0 || x === 1) return 1
  if (x === 0) return y > 0 ? 0 : Infinity
  return exp(y * log(x))
}

const kernelSin = (x: number): number => {
  const z = x * x
  return (
    x +
    x *
      z *
      (-1.66666666666666324348e-1 +
        z *
          (8.33333333332248946124e-3 +
            z *
              (-1.98412698298579493134e-4 +
                z *
                  (2.75573137070700676789e-6 +
                    z * (-2.50507602534068634195e-8 + z * 1.58969099521155010221e-10)))))
  )
}
const kernelCos = (x: number): number => {
  const z = x * x
  return (
    1 -
    (0.5 * z -
      z *
        z *
        (4.16666666666666019037e-2 +
          z *
            (-1.38888888888741095749e-3 +
              z *
                (2.48015872894767294178e-5 +
                  z *
                    (-2.75573143513906633035e-7 +
                      z * (2.0875723212981748279e-9 - z * 1.13596475577881948265e-11))))))
  )
}
/** Quarter turns and the remainder; exact enough for |x| below a million. */
function wave(x: number, shift: number): number {
  const n = Math.round(x * 0.6366197723675814)
  const y = x - n * 1.57079632673412561417 - n * 6.07710050650619224932e-11
  const q = (n + shift) & 3
  const v = q & 1 ? kernelCos(y) : kernelSin(y)
  return q & 2 ? -v : v
}
export const sin = (x: number): number => wave(x, 0)
export const cos = (x: number): number => wave(x, 1)
