import { runQuery } from "./db";

export async function getRoles() {
  const records = await runQuery(`
    MATCH (r:Role)
    RETURN
      r.id AS id,
      r.name AS name,
      r.category AS category,
      r.description AS description
    ORDER BY r.name
  `);

  return records.map((record) => ({
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    description: record.get("description"),
  }));
}

export async function getRoleById(roleId: string) {
  const records = await runQuery(
    `
      MATCH (r:Role {id: $roleId})
      RETURN
        r.id AS id,
        r.name AS name,
        r.category AS category,
        r.description AS description
    `,
    { roleId },
  );

  if (records.length === 0) {
    return null;
  }

  const record = records[0];

  return {
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    description: record.get("description"),
  };
}

export async function getRoleSkills(roleId: string) {
  const records = await runQuery(
    `
      MATCH (r:Role {id: $roleId})-[:REQUIRES]->(s:Skill)
      RETURN
        s.id AS id,
        s.name AS name,
        s.category AS category,
        s.level AS level
      ORDER BY s.name
    `,
    { roleId },
  );

  return records.map((record) => ({
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    level: record.get("level"),
  }));
}

export async function getRoleDetails(roleId: string) {
  const role = await getRoleById(roleId);

  if (!role) {
    return null;
  }

  const skills = await getRoleSkills(roleId);

  const skillIds = skills.map((skill) => skill.id);

  const [resources, projects] = await Promise.all([
    getSkillResources(skillIds),
    getRoleProjects(roleId),
  ]);

  return {
    ...role,
    skills,
    resources,
    projects,
  };
}

export async function getSkillPrerequisites(skillId: string) {
  const records = await runQuery(
    `
      MATCH path =
        (prerequisite:Skill)
        -[:PREREQUISITE_OF*1..3]->
        (skill:Skill {id: $skillId})

      RETURN DISTINCT
        prerequisite.id AS id,
        prerequisite.name AS name,
        prerequisite.category AS category,
        prerequisite.level AS level
      ORDER BY prerequisite.name
    `,
    { skillId },
  );

  return records.map((record) => ({
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    level: record.get("level"),
  }));
}


export async function exploreCareerPath(roleId: string) {
  const records = await runQuery(
    `
      MATCH (r:Role {id: $roleId})-[:REQUIRES]->(required:Skill)

      OPTIONAL MATCH path =
        (prerequisite:Skill)
        -[:PREREQUISITE_OF*1..3]->
        (required)

      WITH required, prerequisite, path
      WHERE prerequisite IS NOT NULL

      RETURN DISTINCT
        required.id AS requiredSkillId,
        required.name AS requiredSkill,
        required.category AS requiredCategory,
        required.level AS requiredLevel,
        prerequisite.id AS prerequisiteSkillId,
        prerequisite.name AS prerequisiteSkill,
        prerequisite.category AS prerequisiteCategory,
        prerequisite.level AS prerequisiteLevel
      ORDER BY requiredSkill, prerequisiteSkill
    `,
    { roleId }
  );

  return records.map((record) => ({
    requiredSkillId: record.get("requiredSkillId"),
    requiredSkill: record.get("requiredSkill"),
    requiredCategory: record.get("requiredCategory"),
    requiredLevel: record.get("requiredLevel"),
    prerequisiteSkillId: record.get("prerequisiteSkillId"),
    prerequisiteSkill: record.get("prerequisiteSkill"),
    prerequisiteCategory: record.get("prerequisiteCategory"),
    prerequisiteLevel: record.get("prerequisiteLevel"),
  }));
}

export async function exploreSkillPath(skillId: string) {
  const records = await runQuery(
    `
      MATCH (skill:Skill {id: $skillId})

      OPTIONAL MATCH path =
        (prerequisite:Skill)
        -[:PREREQUISITE_OF*1..3]->
        (skill)

      WITH skill, path
      WHERE path IS NOT NULL

      RETURN
        skill.id AS skillId,
        skill.name AS skill,
        skill.category AS category,
        skill.level AS level,
        [
          node IN nodes(path) |
          {
            id: node.id,
            name: node.name,
            category: node.category,
            level: node.level
          }
        ] AS skillPath

      ORDER BY skill.name
    `,
    { skillId }
  );

  return records.map((record) => ({
    skillId: record.get("skillId"),
    skill: record.get("skill"),
    category: record.get("category"),
    level: record.get("level"),
    skillPath: record.get("skillPath"),
  }));
}

export async function getSkillSummary(skillId: string) {
  const records = await runQuery(
    `
      MATCH (s:Skill {id: $skillId})
      RETURN
        s.id AS id,
        s.name AS name,
        s.category AS category,
        s.level AS level
    `,
    { skillId }
  );

  if (records.length === 0) {
    return null;
  }

  const record = records[0];

  return {
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    level: record.get("level"),
  };
}

export async function searchGraph(search: string) {
  const records = await runQuery(
    `
      MATCH (n)
      WHERE
        (n:Role OR n:Skill)
        AND toLower(n.name) CONTAINS toLower($search)

      RETURN
        labels(n)[0] AS type,
        n.id AS id,
        n.name AS name,
        n.category AS category
      ORDER BY n.name
      LIMIT 20
    `,
    { search }
  );

  return records.map((record) => ({
    type: record.get("type"),
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
  }));
}

export async function getSkillResources(skillIds: string[]) {
  if (skillIds.length === 0) {
    return [];
  }

  const records = await runQuery(
    `
      MATCH (s:Skill)-[:HAS_RESOURCE]->(r:Resource)
      WHERE s.id IN $skillIds
      RETURN
        s.id AS skillId,
        r.id AS id,
        r.name AS name,
        r.type AS type,
        r.url AS url
      ORDER BY r.name
    `,
    { skillIds }
  );

  return records.map((record) => ({
    skillId: record.get("skillId"),
    id: record.get("id"),
    name: record.get("name"),
    type: record.get("type"),
    url: record.get("url"),
  }));
}

export async function getRoleProjects(roleId: string) {
  const records = await runQuery(
    `
      MATCH (p:Project)-[:RELEVANT_TO]->(r:Role {id: $roleId})
      RETURN
        p.id AS id,
        p.name AS name,
        p.description AS description,
        p.difficulty AS difficulty
      ORDER BY p.name
    `,
    { roleId }
  );

  return records.map((record) => ({
    id: record.get("id"),
    name: record.get("name"),
    description: record.get("description"),
    difficulty: record.get("difficulty"),
  }));
}

export async function getRoleSummary(roleId: string) {
  const records = await runQuery(
    `
      MATCH (r:Role {id: $roleId})
      RETURN
        r.id AS id,
        r.name AS name,
        r.category AS category,
        r.description AS description
    `,
    { roleId }
  );

  if (records.length === 0) {
    return null;
  }

  const record = records[0];

  return {
    id: record.get("id"),
    name: record.get("name"),
    category: record.get("category"),
    description: record.get("description"),
  };
}