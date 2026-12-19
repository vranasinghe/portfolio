import type { IconType } from "react-icons";
import type { SkillCategory } from "./portfolio";
import { SiPytorch, SiOpenai, SiGooglegemini, SiClaude, SiLanggraph, SiLangchain, SiShadcnui, SiFramer, SiFastapi, SiSocketdotio, SiSqlite, SiRedis, SiGithubactions, SiNginx, SiPytest, SiVitest, SiJupyter } from "react-icons/si";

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
  "Data Engineering": [
    { ...logo("Power BI", "/tech/microsoft-power-bi.svg", "#F2C811"), lightPlate: false },
    { ...logo("Seaborn", "/tech/seaborn-icon.svg", "#7AA5BC"), lightPlate: false },
    { ...logo("SSIS", "/tech/sqlserver.svg", "#CC2927"), lightPlate: false },
  ],

  "Frontend": [
    logo("shadcn/ui", SiShadcnui, "#FFFFFF"),
    logo("Framer Motion", SiFramer, "#A970FF"),
  ],
  "Backend & APIs": [
    logo("FastAPI", SiFastapi, "#00BFA6"),
    logo("Socket.IO", SiSocketdotio, "#FFFFFF"),
  ],

  "Databases": [
    logo("SQLite", SiSqlite, "#66B8E0"),
    logo("Redis", SiRedis, "#FF4438"),
  ],
  "DevOps": [
    { ...logo("AWS", "/tech/aws-white-cloud.svg", "#FF9900"), lightPlate: false },
    { ...logo("Render", "/tech/render.png", "#FFFFFF"), lightPlate: false },
    logo("GitHub Actions", SiGithubactions, "#2088FF"),
    logo("Nginx", SiNginx, "#00A84F"),
  ],
  "MLOps": [
    { ...logo("MLflow", "/tech/mlflow-transparent.svg", "#43A6FF"), lightPlate: false, squareIcon: true },
    { ...logo("DVC", "/tech/dvc-transparent.svg", "#13ADC7"), lightPlate: false, squareIcon: true },
    { ...logo("Prometheus", "/tech/prometheus-transparent.svg", "#E6522C"), lightPlate: false, squareIcon: true },
    { ...logo("Grafana", "/tech/grafana-transparent.svg", "#F46800"), lightPlate: false, squareIcon: true },
  ],
  "Testing": [
    logo("Pytest", SiPytest, "#0A9EDC"),
    logo("Playwright", "/tech/playwright.svg", "#45BA4B"),
    logo("Vitest", SiVitest, "#A9CC6A"),
  ],
  "Dev Tools": [
    logo("Jupyter Notebook", SiJupyter, "#F37626"),
  ],
};
