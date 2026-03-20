import Handlebars from 'handlebars';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const templatesDir = resolve(__dirname, '../../templates');
export function renderTemplate(templateName, context) {
    const templatePath = resolve(templatesDir, templateName);
    const templateSource = readFileSync(templatePath, 'utf-8');
    const template = Handlebars.compile(templateSource);
    return template(context);
}
//# sourceMappingURL=template.js.map