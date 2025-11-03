// @ts-check

const { createProjectGraphAsync } = require("@nx/devkit");
const { join } = require("node:path");
const { setWorkspaceRoot } = require("nx/src/utils/workspace-root");
const {
  resetWorkspaceContext,
  setupWorkspaceContext,
} = require("nx/src/utils/workspace-context");

async function main() {
  console.log("Computing project graph for Nx later than 21.5.3...");

  process.env.NX_DAEMON = "false";
  process.env.NX_CACHE_PROJECT_GRAPH = "false";
  process.env.NX_ISOLATE_PLUGINS = "false";

  const testWorkspaceRoot = join(__dirname, "../git-hosted-sibling-committish");
  setWorkspaceRoot(testWorkspaceRoot);
  process.env.NX_WORKSPACE_ROOT_PATH = testWorkspaceRoot;

  resetWorkspaceContext();
  setupWorkspaceContext(testWorkspaceRoot);

  const graph = await createProjectGraphAsync();
  console.log({ "graph-later-than-21.5.3": graph });
  process.exit(0);
}

main();
