import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // 상위 폴더의 pnpm-lock.yaml을 프로젝트 루트로 착각하지 않도록 이 폴더를 루트로 지정해요.
  turbopack: { root: path.join(__dirname) },
  images: {
    // 영화 포스터와 배경 이미지는 TMDB 서버에서 가져와요. 허용 목록에 등록해야 next/image를 쓸 수 있어요.
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" }],
  },
};

export default nextConfig;
