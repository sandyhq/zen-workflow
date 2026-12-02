import { expect, it } from "bun:test";
import { join } from "node:path";

import { defaultTranscriptRoots } from "./worktree-audit.mjs";

const home = "/h";
const present = (...roots) => (path) => (roots.includes(path) ? {} : undefined);

it("scans Claude projects, Pi sessions and the old Pi zen subagent root when they exist", () => {
  const claude = join(home, ".claude", "projects");
  const sessions = join(home, ".pi", "agent", "sessions");
  const zen = join(home, ".pi", "agent", "zen");
  expect(defaultTranscriptRoots({ home, stat: present(claude, sessions, zen) })).toEqual([
    claude,
    sessions,
    zen,
  ]);
});

it("follows PI_CODING_AGENT_DIR for the zen subagent root", () => {
  const zen = join("/pi", "zen");
  expect(defaultTranscriptRoots({ home, piAgentDir: "/pi", stat: present(zen) })).toEqual([zen]);
});

it("skips the zen subagent root when it does not exist", () => {
  const claude = join(home, ".claude", "projects");
  expect(defaultTranscriptRoots({ home, stat: present(claude) })).toEqual([claude]);
});
