import * as React from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const subscribe = () => () => {};

function useHydratedReducedMotion() {
  const reduce = useReducedMotion() ?? false;
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  return mounted ? reduce : false;
}

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Radial glow color at pointer center */
  color?: string;
  /** Diameter of spotlight in pixels */
  size?: number;
  /** Opacity intensity of spotlight */
  intensity?: number;
  /** Keep subtle spotlight centered when not hovered */
  alwaysOn?: boolean;
}

/**
 * Adapted from 21st.dev Spotlight Card (PrequelUI Animate):
 * Spring-tracked cursor spotlight with frosted surface depth.
 */
export function SpotlightCard({
  color = "rgba(76, 130, 186, 0.16)",
  size = 340,
  intensity = 1,
  alwaysOn = false,
  className = "",
  children,
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useHydratedReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 240, damping: 30, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 240, damping: 30, mass: 0.5 });
  const [active, setActive] = React.useState(alwaysOn);

  const gradient = useMotionTemplate`radial-gradient(${size}px circle at ${springX}px ${springY}px, ${color}, transparent 68%)`;

  const place = React.useCallback(
    (clientX: number, clientY: number) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX.set(clientX - rect.left);
      pointerY.set(clientY - rect.top);
    },
    [pointerX, pointerY]
  );

  React.useLayoutEffect(() => {
    if (!alwaysOn) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    pointerX.set(rect.width / 2);
    pointerY.set(rect.height / 2);
  }, [alwaysOn, pointerX, pointerY]);

  return (
    <div
      ref={ref}
      className={`relative isolate overflow-hidden ${className}`}
      style={style}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.pointerType === "touch") return;
        place(event.clientX, event.clientY);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (reduce || event.pointerType === "touch") return;
        place(event.clientX, event.clientY);
        setActive(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (alwaysOn) return;
        setActive(false);
      }}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-0 rounded-[inherit]"
        animate={{ opacity: active || alwaysOn ? intensity : 0 }}
        transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: gradient }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * React Bits BlurText pattern:
 * Resolves headline words smoothly from soft blur into crisp focus.
 */
export function BlurText({
  text,
  className = "",
  delayStep = 0.035,
}: {
  text: string;
  className?: string;
  delayStep?: number;
}) {
  const reduce = useHydratedReducedMotion();
  const words = React.useMemo(() => text.split(" "), [text]);

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.48,
            delay: index * delayStep,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-transform"
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * React Bits CountUp pattern:
 * Smoothly counts numbers when scrolled into view with tabular precision.
 */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.25,
  className = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useHydratedReducedMotion();
  const [displayValue, setDisplayValue] = React.useState(reduce ? to : 0);

  React.useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  const effectiveValue = reduce ? to : displayValue;

  const formatted = React.useMemo(() => {
    const fixed = effectiveValue.toFixed(decimals);
    const [intPart, decPart] = fixed.split(".");
    const withCommas = Number(intPart).toLocaleString("en-IN");
    return decPart ? `${withCommas}.${decPart}` : withCommas;
  }, [effectiveValue, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
