import Image from "next/image";

/** Loading state: the logo icon, pulsing, and nothing else. */
export function PulseMark() {
  return <Image src="/brand/logo-icon.png" alt="" width={432} height={330} sizes="6rem" priority className="pulse-mark h-auto w-24" />;
}
