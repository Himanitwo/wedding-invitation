function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");

  if (!sheet) {
    return ContentService.createTextOutput("Error: Sheet1 tab not found");
  }

  const name = (e.parameter.name || "").trim();
  const attending = (e.parameter.attending || "").trim();
  const guests = (e.parameter.guests || "0").trim();

  if (!name || !["Yes", "No"].includes(attending)) {
    return ContentService.createTextOutput("Error: Invalid RSVP data");
  }

  sheet.appendRow([
    new Date(),
    name,
    attending,
    attending === "Yes" ? guests : "0"
  ]);

  return ContentService.createTextOutput("Success");
}