import fs from "node:fs"
import path from "node:path"

const envPath = path.resolve(process.cwd(), ".env")

if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, "utf8")

    for (const line of envFile.split(/\r?\n/)) {
        const trimmedLine = line.trim()

        if (!trimmedLine || trimmedLine.startsWith("#")) {
            continue
        }

        const equalsIndex = trimmedLine.indexOf("=")

        if (equalsIndex === -1) {
            continue
        }

        const key = trimmedLine.slice(0, equalsIndex).trim()
        let value = trimmedLine.slice(equalsIndex + 1).trim()

        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1)
        }

        if (!process.env[key]) {
            process.env[key] = value
        }
    }
}