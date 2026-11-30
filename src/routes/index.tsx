import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import sceneUrl from "@/assets/scifi_control_room.jpg";
const scene = { url: sceneUrl };
import { SceneOverlay } from "@/components/login/SceneOverlay";
import { LoginCard, type AuthTab } from "@/components/login/LoginCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Login — ReviewHub" },
      { name: "description", content: "Sign in to ReviewHub to review, discover and share the best apps." },
      { property: "og:title", content: "Login — ReviewHub" },
      { property: "og:description", content: "Sign in to ReviewHub to review, discover and share the best apps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: scene.url }],
  }),
  component: Index,
});

function Index() {
  const [tab, setTab] = useState<AuthTab>("login");
  return (
    <main className="rh-page" style={{ ["--rh-scene" as string]: `url(${scene.url})` }}>
      <div className="rh-backdrop" aria-hidden="true" />
      <div className="rh-column">
        <img className="rh-scene-img" src={scene.url} alt="" width={768} height={1376} fetchPriority="high" decoding="async" />
        <SceneOverlay onNavigate={setTab} />
        <LoginCard tab={tab} onTab={setTab} />
      </div>
    </main>
  );
}
