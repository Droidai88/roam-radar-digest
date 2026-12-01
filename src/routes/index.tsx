import { createFileRoute } from "@tanstack/react-router";

import { MonitoringWorkspace } from "@/components/monitoring-workspace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fieldwork — Editorial Intelligence" },
      { name: "description", content: "A private editorial workspace for monitoring travel, hospitality, wellbeing and lifestyle publications." },
      { property: "og:title", content: "Fieldwork — Editorial Intelligence" },
      { property: "og:description", content: "A private editorial workspace for monitoring travel, hospitality, wellbeing and lifestyle publications." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MonitoringWorkspace,
});