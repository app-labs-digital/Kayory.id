import Image from 'next/image';
import { site } from '@/data/site';

export default function Brand({
  className = '',
}: {
  className?: string;
}) {
  return site.logo ? (
    <Image
      className={`brand-image ${className}`}
      src={site.logo}
      alt="Kayory.id"
      width={180}
      height={90}
      priority
    />
  ) : (
    <span
      className={`brand-wordmark ${className}`}
      aria-label="Kayory.id"
      translate="no"
    >
      kayory<span>.id</span>
    </span>
  );
}
