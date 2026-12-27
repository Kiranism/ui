// Sample visitors used by the Overview charts and the hero replay.
export const traffic = [
  [186, 80],
  [305, 200],
  [237, 120],
  [173, 190],
  [209, 130],
  [214, 140],
  [394, 312],
  [220, 155],
  [348, 245],
  [304, 186],
  [439, 258],
  [365, 217],
  [528, 345],
  [457, 310],
].map(([desktop, mobile], i) => ({ day: `Jun ${i + 1}`, desktop, mobile }))
