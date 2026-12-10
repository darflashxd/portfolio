import Image from "next/image";
import { pomicatArsenal } from "@/data/work";

export function ArsenalEvent() {
  return <span className="arsenal-event">
    <Image src="/images/projects/black-hat.webp" alt="" width={240} height={69} unoptimized />
    {pomicatArsenal.event}
  </span>;
}
