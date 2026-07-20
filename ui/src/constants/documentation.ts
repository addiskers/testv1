// In-app help/documentation links are intentionally disabled for SuperVoice.
// All consumers render their help "?" / "Learn more" links only when the URL is
// truthy (e.g. NodeEditDialog: `{documentationUrl && <a .../>}`), so leaving these
// empty hides the links with no dead anchors. Point them at your own docs later
// by filling in the values below.

export const NODE_DOCUMENTATION_URLS: Record<string, string> = {};

export const CONTEXT_VARIABLES_DOC_URL = "";

export const TOOLS_INTRODUCTION_DOC_URL = "";

export const KNOWLEDGE_BASE_DOC_URL = "";

export const PRE_CALL_DATA_FETCH_DOC_URL = "";

export const SETTINGS_DOCUMENTATION_URLS: Record<string, string> = {};

export const WIDGET_MODE_DOCUMENTATION_URLS: Record<"floating" | "inline" | "headless", string> = {
    floating: "",
    inline: "",
    headless: "",
};

export const TOOL_DOCUMENTATION_URLS: Record<string, string> = {};
