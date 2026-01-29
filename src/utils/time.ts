export const parseTimeToFrames = (timeStr: string, fps: number): number => {
  // Supports formats: "mm:ss", "ss", or just numbers
  if (!timeStr) return 0;
  
  const parts = timeStr.split(':').map(Number);
  
  if (parts.some(isNaN)) {
    console.warn(`Invalid time format: ${timeStr}. Defaulting to 0.`);
    return 0;
  }

  let totalSeconds = 0;

  if (parts.length === 2) {
    // mm:ss
    totalSeconds = parts[0] * 60 + parts[1];
  } else if (parts.length === 1) {
    // ss
    totalSeconds = parts[0];
  } else {
      // mm:ss:ff or other formats not strictly requested, but let's stick to simple logic
      // If 3 parts, assume hh:mm:ss? User said "mm:ss".
      // Let's keep it strict to mm:ss as requested.
      return 0;
  }

  return Math.round(totalSeconds * fps);
};
