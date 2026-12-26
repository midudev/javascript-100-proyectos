import { readFileSync } from "node:fs";
import ts from "typescript";
export function demoCode(slug) {
  if (slug === "13-google-translate") {
    const script = readFileSync(`../${slug}/scripts.js`, "utf8");
    const source = ts.createSourceFile(
      "scripts.js",
      script,
      ts.ScriptTarget.Latest,
      true,
    );
    return source.statements
      .filter(ts.isClassDeclaration)
      .flatMap((node) =>
        node.members
          .filter(ts.isMethodDeclaration)
          .map((m) => ({
            name: m.name.getText(source),
            code: m.getText(source),
          })),
      );
  }
  const html = readFileSync(`../${slug}/index.html`, "utf8");
  return Array.from(
    html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi),
  ).flatMap((match) => {
    const source = ts.createSourceFile(
      "demo.js",
      match[1],
      ts.ScriptTarget.Latest,
      true,
    );
    return source.statements.flatMap((node) => {
      if (ts.isFunctionDeclaration(node) && node.name)
        return [{ name: node.name.text, code: node.getText(source) }];
      if (ts.isVariableStatement(node)) {
        const d = node.declarationList.declarations[0];
        if (d?.initializer && ts.isArrowFunction(d.initializer))
          return [{ name: d.name.getText(source), code: node.getText(source) }];
      }
      return [];
    });
  });
}
