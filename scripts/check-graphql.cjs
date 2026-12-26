const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { buildSchema, Kind, parse, Source, validate, validateSchema } = require('graphql');

const root = path.resolve(__dirname, '..');

function readDocuments(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) return readDocuments(file);
        if (!/\.(gql|graphql)$/.test(entry.name)) return [];
        return [parse(new Source(fs.readFileSync(file, 'utf8'), path.relative(root, file)))];
    });
}

function checkGraphql() {
    const schema = buildSchema(fs.readFileSync(path.join(root, 'schema.graphql'), 'utf8'));
    const errors = validateSchema(schema);
    const documents = readDocuments(path.join(root, 'src/graphql'));
    const sourceFile = ts.createSourceFile(
        'src/generated/graphql.ts',
        fs.readFileSync(path.join(root, 'src/generated/graphql.ts'), 'utf8'),
        ts.ScriptTarget.Latest,
        true,
    );
    const generated = [];
    function visit(node) {
        if (ts.isTaggedTemplateExpression(node) && node.tag.getText(sourceFile) === 'gql') {
            if (!ts.isNoSubstitutionTemplateLiteral(node.template)) {
                throw new Error('Interpolated gql template requires resolving its fragment documents');
            }
            generated.push(parse(new Source(node.template.text, 'src/generated/graphql.ts')));
        }
        ts.forEachChild(node, visit);
    }
    visit(sourceFile);
    for (const group of [documents, generated]) {
        errors.push(
            ...validate(schema, { kind: Kind.DOCUMENT, definitions: group.flatMap(({ definitions }) => definitions) }),
        );
    }
    if (errors.length) throw new Error(errors.map((error) => error.toString()).join('\n\n'));
    console.log(`GraphQL: ${documents.length} source documents and ${generated.length} generated documents are valid`);
}

try {
    checkGraphql();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
