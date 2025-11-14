#!/usr/bin/env node
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import chalk from "chalk"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const featureName = process.argv[2]

if (!featureName) {
    console.error(chalk.red("❌ Debes pasar el nombre de la feature."))
    console.log(chalk.gray("Ejemplo: pnpm create:feature users"))
    process.exit(1)
}

const featureDir = path.join(__dirname, "..", "src", "features", featureName)

if (fs.existsSync(featureDir)) {
    console.error(chalk.red(`❌ La feature "${featureName}" ya existe.`))
    process.exit(1)
}

// Estructura base
const structure = [
    "components",
    "hooks",
    "contexts",
    "types",
    "services",
    "lib",

]

fs.mkdirSync(featureDir, { recursive: true })
structure.forEach((folder) => fs.mkdirSync(path.join(featureDir, folder), { recursive: true }))

// Archivos iniciales
fs.writeFileSync(
    path.join(featureDir, "page.tsx"),
    `export default function ${capitalize(featureName)}Page() {
  return <div>${capitalize(featureName)} page</div>;
}
`
)

fs.writeFileSync(
    path.join(featureDir, "index.ts"),
    `export * from "./components";
export * from "./hooks";
export * from "./services";
`
)

console.log(chalk.green(`✅ Feature "${featureName}" creada con éxito.`))
console.log(chalk.gray(`Ubicación: src/features/${featureName}`))

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1)
}
