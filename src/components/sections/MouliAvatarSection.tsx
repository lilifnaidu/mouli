"use client";

import dynamic from "next/dynamic";
import { BrandLoader } from "@/components/ui/BrandLoader";

const MouliAvatar3D = dynamic(() => import("./MouliAvatar3D"), {
  ssr: false,
  loading: () => <BrandLoader label="Loading 3D Model..." tone="light" />,
});

export function MouliAvatarSection() {
  return <MouliAvatar3D />;
}
