import Image from "next/image";

export default function BrandLogo({ className = "h-10 w-auto sm:h-12", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/yuzhicloud-logo.svg" alt="煜知智能 yuzhicloud" width={252} height={72} priority={priority} className={className} />;
}
