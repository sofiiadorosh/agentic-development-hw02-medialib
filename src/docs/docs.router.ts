import { readFileSync } from "node:fs";
import { Router } from "express";
import swaggerUi, { type JsonObject } from "swagger-ui-express";
import { parse } from "yaml";

const DESCRIPTION_FILE = "docs/openapi.yaml";

function loadDescription(): JsonObject | null {
  try {
    const url = new URL(`../../${DESCRIPTION_FILE}`, import.meta.url);
    return parse(readFileSync(url, "utf8")) as JsonObject | null;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(
      `Cannot load the API description ${DESCRIPTION_FILE}:\n${reason}`,
    );
    process.exit(1);
  }
}

export const docsRouter = Router();

// Swagger UI ships its own sample page, which loads an API from the internet.
docsRouter.get(
  ["/index.html", "/swagger-initializer.js"],
  (_req, _res, next) => {
    next("router");
  },
);
docsRouter.use(swaggerUi.serve);
docsRouter.get(
  "/",
  swaggerUi.setup(loadDescription(), {
    swaggerOptions: { validatorUrl: null },
  }),
);
