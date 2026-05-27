const SPREADSHEET_ID = "1J72O7Och3N_UL2jBAWr9scMCNGBIl0V2pwrfDxdC0Rk";

const HEADERS = [
  "Record ID",
  "Profile ID",
  "Profile Name",
  "Platform",
  "Status",
  "Created At",
  "Approved At",
  "Posted At",
  "Post Date",
  "Category",
  "Post Title",
  "Full Caption / Post Content",
  "Hashtags",
  "CTA",
  "Image Prompt",
  "Trend Notes",
  "Source Titles",
  "Source URLs",
  "Business Positioning",
  "Audience",
  "Services",
  "Tone",
  "Manual Posting Notes",
];

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || "{}");
  const platform = String(payload.platform || "linkedin").toLowerCase();
  const sheetName = platform === "instagram" ? "instagram" : "linkedin";
  const sheet = getOrCreateSheet_(sheetName);

  ensureHeaders_(sheet);
  upsertRow_(sheet, payload);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, sheet: sheetName }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_(name) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
}

function ensureHeaders_(sheet) {
  const current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const needsHeaders = current.every((cell) => !cell);
  if (needsHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }
}

function upsertRow_(sheet, payload) {
  const ids = sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), 1).getValues().flat();
  const rowIndex = ids.findIndex((id) => id === payload.id);
  const targetRow = rowIndex >= 0 ? rowIndex + 2 : sheet.getLastRow() + 1;
  sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([buildRow_(payload)]);
  sheet.getRange(targetRow, 1, 1, HEADERS.length).setWrap(true);
}

function buildRow_(payload) {
  const sources = Array.isArray(payload.sources) ? payload.sources : [];
  const profile = payload.profile || {};
  return [
    payload.id || "",
    payload.profileId || "",
    payload.profileName || "",
    payload.platform || "",
    payload.status || "",
    payload.createdAt || "",
    payload.approvedAt || "",
    payload.postedAt || "",
    payload.postDate || "",
    payload.category || "",
    payload.title || "",
    payload.content || "",
    payload.hashtags || "",
    payload.cta || "",
    payload.imagePrompt || "",
    payload.notes || "",
    sources.map((source) => source.title || "").join("\n"),
    sources.map((source) => source.url || "").join("\n"),
    profile.positioning || "",
    profile.audience || "",
    profile.services || "",
    profile.tone || "",
    payload.manualPostingNotes || "",
  ];
}
