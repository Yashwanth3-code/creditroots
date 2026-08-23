import { useState, useEffect, useRef } from 'react';

/**
 * Standard cubic ease-out function for smooth, professional fintech UI transitions.
 */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Exponential ease-out function for snappier number count-ups.
 */
export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Hook to smoothly animate a number or formatted string from 0 to target value on mount/change.
 */
export function useCountUp(
  targetValue: number | string,
  durationMs: number = 750,
  delayMs: number = 0
): string {
  // Parse numeric value, prefix (e.g. "₹", "#"), suffix (e.g. "%", " Cases", " SCORE"), and decimal places
  const str = String(targetValue).trim();
  
  // Extract currency / symbol prefixes e.g. "₹", "#"
  const prefixMatch = str.match(/^([^0-9.-]+)/);
  const prefix = prefixMatch ? prefixMatch[1] : '';
  
  // Extract suffixes e.g. "%", " Cases", " SCORE", " PASSPORTS", " NODES", " IN-FLIGHT"
  const suffixMatch = str.match(/([^\d.,\s]+.*)$/);
  const suffix = suffixMatch ? (prefixMatch && suffixMatch[0] === prefixMatch[0] ? '' : suffixMatch[0]) : '';
  
  // Clean raw number
  const cleanNumStr = str
    .replace(/^[^0-9.-]+/, '')
    .replace(/[^0-9.]/g, '');
  const numericTarget = parseFloat(cleanNumStr) || 0;
  const isInteger = !cleanNumStr.includes('.');
  const hasCommaFormatting = str.includes(',');

  const [currentDisplay, setCurrentDisplay] = useState<string>(() => {
    return prefix + (isInteger ? '0' : '0.0') + (suffix ? ` ${suffix}` : '');
  });

  const requestRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / durationMs, 1);
      const easedProgress = easeOutExpo(progress);
      const currentNum = numericTarget * easedProgress;

      let formattedNum = '';
      if (isInteger) {
        const rounded = Math.round(currentNum);
        formattedNum = hasCommaFormatting 
          ? new Intl.NumberFormat('en-IN').format(rounded)
          : String(rounded);
      } else {
        const fixed = currentNum.toFixed(1);
        formattedNum = hasCommaFormatting
          ? parseFloat(fixed).toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
          : fixed;
      }

      // Preserve full structure
      let result = '';
      if (prefix) result += prefix;
      result += formattedNum;
      if (suffix) {
        if (!result.endsWith(' ') && !suffix.startsWith(' ') && suffix !== '%') {
          result += ' ';
        }
        result += suffix;
      }

      setCurrentDisplay(result);

      if (progress < 1) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        // Guarantee exact target string on complete
        setCurrentDisplay(str);
      }
    };

    timeoutId = setTimeout(() => {
      startTimeRef.current = null;
      requestRef.current = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [targetValue, durationMs, delayMs]);

  return currentDisplay;
}

/**
 * Hook to provide an animated progress value from 0 to 1 for SVG drawing & chart dimensions.
 */
export function useEntranceProgress(
  durationMs: number = 750,
  delayMs: number = 50
): number {
  const [progress, setProgress] = useState<number>(0);
  const requestRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    setProgress(0);

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const p = Math.min(elapsed / durationMs, 1);
      const eased = easeOutCubic(p);

      setProgress(eased);

      if (p < 1) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        setProgress(1);
      }
    };

    timeoutId = setTimeout(() => {
      startTimeRef.current = null;
      requestRef.current = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [durationMs, delayMs]);

  return progress;
}
