"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

import { GithubProfileLink } from "@/components/ui/graph-profile-link";
import { Panel, PanelContent } from "@/components/ui/panel";
import { USER } from "@/data/user";
import { GITHUB_URL } from "@/lib/url";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false },
);

// Same greens as GitHub, with neutral empty cells to match the page
const GITHUB_THEME = {
  light: ["#efefef", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#1f1f1f", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

const currentYear = new Date().getFullYear();

const GithubGraph = () => {
  const { resolvedTheme } = useTheme();

  return (
    <Panel id="github-graph">
      <PanelContent className="space-y-3">
        <div className="flex items-center justify-start gap-3">
          <GithubProfileLink href={GITHUB_URL} />
          <h3 className="text-sm font-semibold text-foreground">GitHub.</h3>
        </div>
        <GitHubCalendar
          className="activity-graph"
          username={USER.username}
          year={currentYear}
          theme={GITHUB_THEME}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          fontSize={13}
        />
      </PanelContent>
    </Panel>
  );
};

export default GithubGraph;
