"use client";

import { useState } from "react";
import Image from "next/image";

// Drop a photo in /public/team/ named by the member's initials (lowercase),
// e.g. /public/team/ah.jpg. If the file is missing or fails to load, the
// avatar gracefully falls back to the gradient + initials badge.
export const TEAM_PHOTOS: Record<string, string> = {
  ah: "/images/ah.jpg",
  cto: "/images/cto.jpg",
  da: "/images/da.jpg",
  dp: "/images/dp.jpg",
  ds: "/images/ds.jpg",
  fo: "/images/fo.jpg",
};

export function TeamAvatar({
  initials,
  gradient,
  name,
}: {
  initials: string;
  gradient: string;
  name: string;
}) {
  const key = initials.toLowerCase();
  const src = TEAM_PHOTOS[key];
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className="relative mb-4 size-16 overflow-hidden rounded-full ring-2 ring-brand/15">
        <Image
          src={src}
          alt={name}
          fill
          sizes="64px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`mb-4 grid size-16 place-items-center rounded-full bg-gradient-to-br ${gradient} font-heading text-base font-bold text-white`}
    >
      {initials}
    </div>
  );
}
