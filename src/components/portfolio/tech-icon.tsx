import {
  Binary,
  Boxes,
  BrainCircuit,
  Cloud,
  CodeXml,
  Cpu,
  Database,
  DatabaseZap,
  FileCode2,
  FileText,
  GraduationCap,
  Lightbulb,
  ListChecks,
  MessagesSquare,
  Sparkles,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siCss,
  siDatabricks,
  siFlask,
  siGit,
  siGithub,
  siHibernate,
  siHtml5,
  siJavascript,
  siMysql,
  siOpenjdk,
  siPython,
  siSnowflake,
  siSpring,
  siSpringboot,
  siSqlite,
  type SimpleIcon,
} from "simple-icons";

import { cn } from "@/lib/utils";

const brandIcons: Record<string, SimpleIcon> = {
  Java: siOpenjdk,
  Python: siPython,
  "Spring Boot": siSpringboot,
  Spring: siSpring,
  MySQL: siMysql,
  GitHub: siGithub,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  Hibernate: siHibernate,
  Flask: siFlask,
  SQLite: siSqlite,
  Git: siGit,
  Databricks: siDatabricks,
  Snowflake: siSnowflake,
};

const genericIcons: Record<string, LucideIcon> = {
  SQL: Database,
  "Data Structures and Algorithms": Binary,
  "Object-Oriented Programming": Boxes,
  "Database Management Systems": DatabaseZap,
  "Operating Systems": Cpu,
  "REST APIs": Webhook,
  "CRUD Operations": ListChecks,
  CRUD: ListChecks,
  "Visual Studio Code": CodeXml,
  "MS Office": FileText,
  "Cloud Computing": Cloud,
  "Data Engineering": Workflow,
  "Artificial Intelligence": BrainCircuit,
  "Machine Learning": Sparkles,
  Communication: MessagesSquare,
  Teamwork: Users,
  "Problem Solving": Lightbulb,
  "Amazon Web Services": Cloud,
  "Microsoft Learn": GraduationCap,
  "File Handling": FileCode2,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const brand = brandIcons[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={cn("size-5", className)}
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = genericIcons[name] ?? CodeXml;
  return <Icon aria-hidden="true" className={cn("size-5", className)} />;
}
