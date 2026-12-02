import type { IconType } from "react-icons";
import type { SkillCategory } from "./portfolio";
import { SiPytorch, SiOpenai, SiGooglegemini, SiClaude, SiLanggraph, SiLangchain, SiShadcnui, SiFramer, SiFastapi, SiSocketdotio, SiSqlite, SiRedis, SiGithubactions, SiNginx, SiMlflow, SiDvc, SiPrometheus, SiGrafana, SiPytest, SiVitest, SiJupyter } from "react-icons/si";

type Skill = SkillCategory["items"][number];

function logo(name: string, asset: IconType | string, brandColor: string): Skill {
  return { name, ...(typeof asset === "string" ? { iconUrl: asset, lightPlate: true, vivid: true } : { Icon: asset }), brandColor, bgColor: brandColor + "1F", hoverGlow: brandColor + "40" };
}

// Approved technologies with project implementation or configuration evidence.
export const additionalSkills: Record<string, Skill[]> = {
  "ML & Deep Learning": [
    logo("XGBoost", "/tech/xgboost.png", "#2A8D74"),
    logo("Torchvision", SiPytorch, "#EE4C2C"),
  ],
  "Generative AI & RAG": [
    logo("OpenAI-compatible APIs", SiOpenai, "#FFFFFF"),
    logo("Gemini API", SiGooglegemini, "#8E75B2"),
    logo("Claude API", SiClaude, "#D97757"),
  ],
  "Agentic AI": [
    logo("LangGraph", SiLanggraph, "#80CBC4"),
    logo("LangChain", SiLangchain, "#80CBC4"),
  ],
  "Data Engineering & Analytics": [
    { ...logo("Power BI", "/tech/microsoft-power-bi.svg", "#F2C811"), lightPlate: false },
    { ...logo("Seaborn", "/tech/seaborn-icon.svg", "#7AA5BC"), lightPlate: false },
    { ...logo("SSIS", "/tech/sqlserver.svg", "#CC2927"), lightPlate: false },
  ],

  "Frontend Development": [
    logo("shadcn/ui", SiShadcnui, "#FFFFFF"),
    logo("Framer Motion", SiFramer, "#A970FF"),
  ],
  "Backend & APIs": [
    logo("FastAPI", SiFastapi, "#00BFA6"),
    logo("Socket.IO", SiSocketdotio, "#FFFFFF"),
  ],

  "Databases & Storage": [
    logo("SQLite", SiSqlite, "#66B8E0"),
    logo("Redis", SiRedis, "#FF4438"),
  ],
  "DevOps & MLOps": [
    logo("GitHub Actions", SiGithubactions, "#2088FF"),
    logo("Nginx", SiNginx, "#00A84F"),
    logo("MLflow", SiMlflow, "#43A6FF"),
    logo("DVC", SiDvc, "#13ADC7"),
    logo("Prometheus", SiPrometheus, "#E6522C"),
    logo("Grafana", SiGrafana, "#F46800"),
  ],
  "Testing & Quality Assurance": [
    logo("Pytest", SiPytest, "#0A9EDC"),
    logo("Playwright", "/tech/playwright.svg", "#45BA4B"),
    logo("Vitest", SiVitest, "#A9CC6A"),
  ],
  "Development Tools": [
    logo("Jupyter Notebook", SiJupyter, "#F37626"),
  ],
};
