/**
 * Opportunity Roundup — Google Form creator
 * --------------------------------------------------------------
 * This runs in YOUR Google account. The Opportunity Roundup tool
 * sends it a title + blurb; it builds a Google Form with the six
 * standard questions, links responses to a Sheet, and returns the
 * shareable link.
 *
 * One-time setup is in SETUP.md. In short:
 *   1. script.google.com ▸ New project ▸ paste this file.
 *   2. Deploy ▸ New deployment ▸ Web app.
 *        Execute as:      Me
 *        Who has access:  Anyone
 *   3. Copy the /exec URL it gives you and paste it into the tool
 *      (Step 3 ▸ "Connect your Google account").
 */

// OPTIONAL — one master spreadsheet for every form's responses.
// Paste the Sheet's ID here (the part of its URL between /d/ and /edit).
// Leave as "" to give each new form its own fresh responses sheet.
var MASTER_SHEET_ID = "";

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    return json(createOpportunityForm(data.title, data.description));
  } catch (err) {
    return json({ ok: false, error: String((err && err.message) || err) });
  }
}

// Visiting the /exec URL in a browser creates a sample form —
// handy for checking the deployment works.
function doGet() {
  return json(createOpportunityForm(
    "Test opportunity — sign-up",
    "Test opportunity — a quick sample.\n\nWhat: A test.\nWhen: Today.\nWhere: Online.\n\n" +
    "Fill in the quick form below to let us know if you'd like to come along."
  ));
}

function createOpportunityForm(title, description) {
  var form = FormApp.create(title || "Opportunity sign-up");
  form.setDescription(description || "");
  form.setCollectEmail(false);

  form.addTextItem().setTitle("Full name").setRequired(true);
  form.addTextItem().setTitle("Email address").setRequired(true);
  form.addTextItem().setTitle("Phone number").setRequired(true);

  form.addMultipleChoiceItem()
      .setTitle("Do you want to attend?")
      .setChoiceValues(["Yes", "No", "Maybe"])
      .setRequired(true);

  form.addMultipleChoiceItem()
      .setTitle("Are you bringing someone?")
      .setChoiceValues(["No, just me", "Yes, one other person", "Yes, a few of us"]);

  form.addMultipleChoiceItem()
      .setTitle("Do you need transport support?")
      .setChoiceValues(["Yes", "No"]);

  var sheetUrl = "";
  if (MASTER_SHEET_ID) {
    form.setDestination(FormApp.DestinationType.SPREADSHEET, MASTER_SHEET_ID);
    sheetUrl = "https://docs.google.com/spreadsheets/d/" + MASTER_SHEET_ID + "/edit";
  } else {
    var ss = SpreadsheetApp.create((title || "Opportunity") + " — responses");
    form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
    sheetUrl = ss.getUrl();
  }

  return {
    ok: true,
    id: form.getId(),
    editUrl: form.getEditUrl(),
    responderUrl: form.shortenFormUrl(form.getPublishedUrl()), // forms.gle/… short link
    sheetUrl: sheetUrl
  };
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
