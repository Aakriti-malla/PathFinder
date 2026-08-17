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

  return {
    ...role,
    skills,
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
      MATCH path =
        (r:Role {id: $roleId})
        -[:REQUIRES]->(required:Skill)
        <-[:PREREQUISITE_OF*1..3]-
        (prerequisite:Skill)

      RETURN DISTINCT
        required.id AS requiredSkillId,
        required.name AS requiredSkill,
        prerequisite.id AS prerequisiteSkillId,
        prerequisite.name AS prerequisiteSkill
      ORDER BY requiredSkill, prerequisiteSkill
    `,
    { roleId }
  );

  return records.map((record) => ({
    requiredSkillId: record.get("requiredSkillId"),
    requiredSkill: record.get("requiredSkill"),
    prerequisiteSkillId: record.get("prerequisiteSkillId"),
    prerequisiteSkill: record.get("prerequisiteSkill"),
  }));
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
