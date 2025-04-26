import fs from "fs";
import matter from "gray-matter";
import path from "path";

const rootDirectory = path.join(process.cwd(), "content", "projects");

export type Project = {
 metadata: ProjectMetadata;
 content: string;
};

export type ProjectMetadata = {
 title?: string;
 summary?: string;
 image?: string;
 author?: string;
 publishedAt?: string;
 slug: string;
 builtWith?: string[];
};

export async function getProjectBySlug(
 slug: Promise<string>
): Promise<Project | null> {
 try {
  const resolvedSlug = await slug;
  const filePath = path.join(rootDirectory, `${resolvedSlug}.mdx`);
  const fileContent = fs.readFileSync(filePath, { encoding: "utf8" });
  const { data, content } = matter(fileContent);
  return { metadata: { ...data, slug: resolvedSlug }, content };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
 } catch (error) {
  return null;
 }
}

export async function getProjects(limit?: number): Promise<ProjectMetadata[]> {
 const files = fs.readdirSync(rootDirectory);

 const projects = files
  .map((file) => getProjectMetadata(file))
  .sort((a, b) => {
   if (new Date(a.publishedAt ?? "") < new Date(b.publishedAt ?? "")) {
    return 1;
   } else {
    return -1;
   }
  });

 if (limit) {
  return projects.slice(0, limit);
 }

 return projects;
}

export function getProjectMetadata(filepath: string): ProjectMetadata {
 const slug = filepath.replace(/\.mdx$/, "");
 const filePath = path.join(rootDirectory, filepath);
 const fileContent = fs.readFileSync(filePath, { encoding: "utf8" });
 const { data } = matter(fileContent);
 return { ...data, slug };
}
