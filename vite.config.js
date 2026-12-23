import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { marked } from "marked";
import { readFileSync, globSync } from "node:fs";

function extract(file) {
  const raw = readFileSync(file, "utf8").replaceAll("\r", "");
  const sources = Object.fromEntries(
    [...raw.matchAll(/- (S\d+) · \[(.*?)\]\((.*?)\)/g)].map(
      ([, id, name, url]) => [id, { name, url }],
    ),
  );
  const body = raw
    .split("## B. ")[1]
    .split("## C. ")[0]
    .replace(
      /^\*\*(Dòng Thạch Hãn – Dòng sông ký ức|Giá trị lịch sử của 81 ngày đêm)\*\*$/gm,
      "#### $1",
    );
  const sections = body.split(/^### \d+\. /m).map((part) => {
    const [title, ...lines] = part.split("\n");
    const blocks = lines
      .join("\n")
      .split(/^#### /m)
      .map((block, i) => {
        const heading = i ? block.split("\n")[0] : "";
        const md = block.slice(heading.length).trim();
        const html = marked.parse(
          md.replace(
            /\[(S\d+)\]/g,
            (_, id) =>
              '<sup><a href="' +
              sources[id].url +
              '" title="' +
              sources[id].name +
              '">[' +
              id +
              "]</a></sup>",
          ),
        );
        return { heading, html };
      });
    return { title, blocks };
  });
  const rows = (s) =>
    s
      .split("\n")
      .filter((l) => l.startsWith("|"))
      .slice(2)
      .map((l) =>
        l
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim()),
      );
  return {
    sections,
    sources,
    events: rows(body.split("### 04.")[1].split("### 05.")[0]),
    slides: rows(raw.split("### Kịch bản 18 slide")[1].split("### Menu")[0]),
  };
}
export default defineConfig({
  base: "./",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "select",
              test: /node_modules[\\/](react-select|@emotion)[\\/]/,
            },
          ],
        },
      },
    },
  },
  define: {
    __LOCAL_IMAGES__: JSON.stringify(
      globSync("images/**/*.webp", { cwd: "public" }).map(
        (file) => "./" + file.replaceAll("\\", "/"),
      ),
    ),
  },
  plugins: [
    react(),
    tailwind(),
    {
      name: "noi-dung",
      load(id) {
        if (id.endsWith("quang-tri-context.md"))
          return "export default " + JSON.stringify(extract(id));
      },
    },
  ],
});
