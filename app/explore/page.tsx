import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "@/app/components/Header";
import GraphView from "@/app/components/GraphView";
import RoleCard from "../components/RoleCard";

import {
  exploreCareerPath,
  exploreSkillPath,
  getRoles,
  getRoleSummary,
  getSkillSummary,
} from "@/app/lib/queries";

type PageProps = {
  searchParams: Promise<{
    roleId?: string;
    skill?: string;
  }>;
};

export default async function ExplorePage({
  searchParams,
}: PageProps) {
  const { roleId, skill } = await searchParams;

  /*
   * ========================================================
   * ROLE EXPLORATION
   * /explore?roleId=frontend-engineer
   * ========================================================
   */

  if (roleId) {
    const [role, paths] = await Promise.all([
      getRoleSummary(roleId),
      exploreCareerPath(roleId),
    ]);

    if (!role) {
      notFound();
    }

    return (
      <div className="min-h-screen bg-slate-50">
        <Header />

        <main className="mx-auto max-w-6xl px-6 py-12">
          <Link
            href={`/roles/${role.id}`}
            className="text-sm text-slate-500 transition hover:text-slate-900"
          >
            ← Back to {role.name}
          </Link>

          <section className="mt-8">
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              Learning Path
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950">
              Your path to {role.name}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
              Explore how prerequisite skills connect to the
              skills required for this career.
            </p>
          </section>

          <section className="mt-10">
            {paths.length === 0 ? (
              <NoPathState
                message="We couldn't find prerequisite relationships for this career yet."
              />
            ) : (
              <>
                <PathExplorer paths={paths} />

                <GraphView paths={paths} />
              </>
            )}
          </section>
        </main>
      </div>
    );
  }

  /*
   * ========================================================
   * SKILL EXPLORATION
   * /explore?skill=react
   * ========================================================
   */

  if (skill) {
    const [skillSummary, paths] = await Promise.all([
      getSkillSummary(skill),
      exploreSkillPath(skill),
    ]);

    if (!skillSummary) {
      notFound();
    }

    return (
      <div className="min-h-screen bg-slate-50">
        <Header />

        <main className="mx-auto max-w-6xl px-6 py-12">
          <Link
            href="/"
            className="text-sm text-slate-500 transition hover:text-slate-900"
          >
            ← Back to careers
          </Link>

          <section className="mt-8">
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              Skill Exploration
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950">
              Prerequisites for {skillSummary.name}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
              Follow the prerequisite skills you should build
              before learning {skillSummary.name}.
            </p>
          </section>

          <section className="mt-10">
            {paths.length === 0 ? (
              <NoPathState
                message={`No prerequisite skills were found for ${skillSummary.name}.`}
              />
            ) : (
              <SkillPathExplorer paths={paths} />
            )}
          </section>
        </main>
      </div>
    );
  }

  /*
   * ========================================================
   * NOTHING SELECTED
   * ========================================================
   */

  return <ExploreEmptyState />;
}

/*
 * ==========================================================
 * EMPTY EXPLORE STATE
 * ==========================================================
 */

async function ExploreEmptyState() {
  const roles = await getRoles();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-950">
          Explore a career path
        </h1>

        <p className="mt-4 text-slate-500">
          Select a career from the dashboard to explore its
          learning path.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Browse careers
        </Link>
      </main>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Explore
            </p>

            <h3 className="mt-1 text-2xl font-semibold text-slate-900">
              Career paths
            </h3>
          </div>

          <span className="text-sm text-slate-400">
            {roles.length} roles
          </span>
        </div>

        {roles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h4 className="font-medium text-slate-900">
              No career paths available
            </h4>

            <p className="mt-2 text-sm text-slate-500">
              Seed the database to see available career paths.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/*
 * ==========================================================
 * NO PATH STATE
 * ==========================================================
 */

function NoPathState({
  message,
}: {
  message: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <h2 className="font-semibold text-slate-900">
        No learning paths found
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        {message}
      </p>
    </div>
  );
}

/*
 * ==========================================================
 * ROLE PATH EXPLORER
 * ==========================================================
 */

type RolePath = {
  requiredSkillId: string;
  requiredSkill: string;
  requiredCategory: string;
  requiredLevel: string;

  prerequisiteSkillId: string;
  prerequisiteSkill: string;
  prerequisiteCategory: string;
  prerequisiteLevel: string;
};

function PathExplorer({
  paths,
}: {
  paths: RolePath[];
}) {
  const grouped = paths.reduce<
    Record<
      string,
      {
        id: string;
        name: string;
        category: string;
        level: string;
        prerequisites: {
          id: string;
          name: string;
          category: string;
          level: string;
        }[];
      }
    >
  >((acc, path) => {
    if (!acc[path.requiredSkillId]) {
      acc[path.requiredSkillId] = {
        id: path.requiredSkillId,
        name: path.requiredSkill,
        category: path.requiredCategory,
        level: path.requiredLevel,
        prerequisites: [],
      };
    }

    const alreadyExists = acc[
      path.requiredSkillId
    ].prerequisites.some(
      (item) => item.id === path.prerequisiteSkillId,
    );

    if (!alreadyExists) {
      acc[path.requiredSkillId].prerequisites.push({
        id: path.prerequisiteSkillId,
        name: path.prerequisiteSkill,
        category: path.prerequisiteCategory,
        level: path.prerequisiteLevel,
      });
    }

    return acc;
  }, {});

  const groups = Object.values(grouped);

  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div
          key={group.id}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Required skill
              </p>

              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                {group.name}
              </h2>

              <div className="mt-2 flex gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                  {group.category}
                </span>

                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                  {group.level}
                </span>
              </div>
            </div>

            <div className="hidden text-2xl text-slate-300 sm:block">
              ←
            </div>

            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Build these first
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {group.prerequisites.map((skill) => (
                  <div
                    key={skill.id}
                    className="rounded-xl border border-slate-200 px-4 py-3"
                  >
                    <p className="text-sm font-medium text-slate-900">
                      {skill.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {skill.level}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/*
 * ==========================================================
 * SKILL PATH EXPLORER
 * ==========================================================
 */

type SkillPath = {
  skillId: string;
  skill: string;
  category: string;
  level: string;

  skillPath: {
    id: string;
    name: string;
    category: string;
    level: string;
  }[];
};

function SkillPathExplorer({
  paths,
}: {
  paths: SkillPath[];
}) {
  /*
   * Pick the longest prerequisite chain.
   *
   * Example:
   *
   * Programming Fundamentals
   *        ↓
   *       HTML
   *        ↓
   *       CSS
   *        ↓
   *    JavaScript
   *        ↓
   *      React
   *
   * Instead of rendering every possible path separately.
   */

  const longestPath = paths.reduce<SkillPath | null>(
    (longest, current) => {
      if (!longest) {
        return current;
      }

      return current.skillPath.length >
        longest.skillPath.length
        ? current
        : longest;
    },
    null,
  );

  if (!longestPath) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Skill information */}
      <div className="mb-8">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Prerequisite path
        </p>

        <h2 className="mt-1 text-2xl font-semibold text-slate-900">
          {longestPath.skill}
        </h2>

        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
            {longestPath.category}
          </span>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
            {longestPath.level}
          </span>
        </div>
      </div>

      {/* Learning chain */}
      <div className="overflow-x-auto">
        <div className="flex min-w-max items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          {longestPath.skillPath.map(
            (skill, index) => (
              <div
                key={`${skill.id}-${index}`}
                className="flex items-center gap-3"
              >
                <div
                  className={`
                    rounded-2xl border px-5 py-4
                    shadow-sm
                    ${
                      index ===
                      longestPath.skillPath.length - 1
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-900"
                    }
                  `}
                >
                  <p className="text-sm font-semibold">
                    {skill.name}
                  </p>

                  <p
                    className={`
                      mt-1 text-xs
                      ${
                        index ===
                        longestPath.skillPath.length - 1
                          ? "text-slate-300"
                          : "text-slate-400"
                      }
                    `}
                  >
                    {skill.level}
                  </p>
                </div>

                {index <
                  longestPath.skillPath.length - 1 && (
                  <span className="text-xl text-slate-300">
                    →
                  </span>
                )}
              </div>
            ),
          )}
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Build each skill from left to right before progressing
        to the selected skill.
      </p>
    </div>
  );
}