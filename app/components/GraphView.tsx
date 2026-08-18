type Path = {
  requiredSkillId: string;
  requiredSkill: string;
  requiredCategory: string;
  requiredLevel: string;
  prerequisiteSkillId: string;
  prerequisiteSkill: string;
  prerequisiteCategory: string;
  prerequisiteLevel: string;
};

export default function GraphView({ paths }: { paths: Path[] }) {
  const nodes = new Map<
    string,
    {
      id: string;
      name: string;
      category: string;
      level: string;
    }
  >();

  paths.forEach((path) => {
    nodes.set(path.requiredSkillId, {
      id: path.requiredSkillId,
      name: path.requiredSkill,
      category: path.requiredCategory,
      level: path.requiredLevel,
    });

    nodes.set(path.prerequisiteSkillId, {
      id: path.prerequisiteSkillId,
      name: path.prerequisiteSkill,
      category: path.prerequisiteCategory,
      level: path.prerequisiteLevel,
    });
  });

  return (
    <section className="mt-10">
      <div className="mb-6">
        <p className="text-sm font-medium text-slate-500">
          Graph view
        </p>

        <h2 className="mt-1 text-2xl font-semibold text-slate-900">
          Skill relationships
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Each connection represents a prerequisite relationship
          discovered in the graph.
        </p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex min-w-212.5 items-center justify-center gap-6">
          <div className="flex w-56 flex-col gap-4">
            <p className="mb-1 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
              Foundations
            </p>

            {Array.from(nodes.values())
              .filter((node) =>
                paths.some(
                  (path) =>
                    path.prerequisiteSkillId === node.id &&
                    path.prerequisiteSkillId !==
                      path.requiredSkillId
                )
              )
              .slice(0, 5)
              .map((node) => (
                <NodeCard key={node.id} node={node} />
              ))}
          </div>

          <div className="text-3xl text-slate-300">→</div>

          <div className="flex w-56 flex-col gap-4">
            <p className="mb-1 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
              Career Skills
            </p>

            {Array.from(nodes.values())
              .filter((node) =>
                paths.some(
                  (path) => path.requiredSkillId === node.id
                )
              )
              .slice(0, 5)
              .map((node) => (
                <NodeCard
                  key={node.id}
                  node={node}
                  highlighted
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NodeCard({
  node,
  highlighted = false,
}: {
  node: {
    id: string;
    name: string;
    category: string;
    level: string;
  };
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        highlighted
          ? "border-slate-300 bg-slate-900 text-white"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <p
        className={`text-sm font-semibold ${
          highlighted ? "text-white" : "text-slate-900"
        }`}
      >
        {node.name}
      </p>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span
          className={`text-xs ${
            highlighted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {node.category}
        </span>

        <span
          className={`text-xs ${
            highlighted ? "text-slate-300" : "text-slate-400"
          }`}
        >
          {node.level}
        </span>
      </div>
    </div>
  );
}