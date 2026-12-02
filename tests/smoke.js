"use strict";
/* Executable smoke test for the chat-map templates.
   Loads each template in jsdom and runs its real scripts end to end:
   parse, layout loop, feed/detail rendering, and the view switcher.
   Skips cleanly (exit 0) when jsdom is not installed, mirroring the
   keifu repo's guard tests:  npm install --no-save jsdom@25  enables it. */
var fs = require("fs");
var path = require("path");
var JSDOM;
try {
  JSDOM = require("jsdom").JSDOM;
} catch (e) {
  console.log("SKIP - jsdom not installed (npm install --no-save jsdom@25)");
  process.exit(0);
}

var failures = 0;
function ok(cond, name) {
  if (cond) { console.log("ok - " + name); }
  else { failures++; console.log("FAIL - " + name); }
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function loadTemplate(file) {
  var html = fs.readFileSync(path.join(__dirname, "..", "assets", file), "utf8");
  var errors = [];
  var vc = new (require("jsdom").VirtualConsole)();
  vc.on("jsdomError", function (e) { errors.push(String(e.detail && e.detail.message || e.message || e)); });
  var dom = new JSDOM(html, {
    runScripts: "dangerously",
    pretendToBeVisual: true,
    url: "https://localhost/",
    virtualConsole: vc
  });
  return { dom: dom, errors: errors };
}

async function checkFull(file) {
  var t = loadTemplate(file);
  var d = t.dom.window.document;
  await sleep(1200);
  ok(t.errors.length === 0, file + ": scripts run without errors" + (t.errors.length ? " (" + t.errors[0] + ")" : ""));
  var data = t.dom.window.CM_DATA;
  ok(!!data, file + ": CM_DATA present");
  if (!data) { t.dom.window.close(); return; }
  ok(d.querySelectorAll("#cg2Nodes circle").length === data.nodes.length,
    file + ": graph renders one circle per node");
  ok(d.getElementById("cg2Feed").children.length === data.events.length,
    file + ": feed renders one row per event");
  ok(d.querySelectorAll(".cmc-card").length === data.nodes.length,
    file + ": cards render one card per node");
  ok(d.getElementById("cmtTree").children.length > 0, file + ": tree renders clusters");
  // view switcher: click through Cards and Tree and back
  d.getElementById("cmxVCards").click();
  await sleep(150);
  ok(d.getElementById("viewCards").style.display !== "none", file + ": cards view shows on click");
  d.getElementById("cmxVTree").click();
  await sleep(150);
  ok(d.getElementById("viewTree").style.display !== "none", file + ": tree view shows on click");
  d.getElementById("cmxVGraph").click();
  await sleep(150);
  ok(t.errors.length === 0, file + ": no errors after view switching");
  t.dom.window.close();
}

async function checkBasic(file) {
  var t = loadTemplate(file);
  var d = t.dom.window.document;
  await sleep(1200);
  ok(t.errors.length === 0, file + ": scripts run without errors" + (t.errors.length ? " (" + t.errors[0] + ")" : ""));
  ok(d.querySelectorAll("#cg2Nodes circle").length >= 1, file + ": graph renders nodes");
  ok(d.getElementById("cg2Feed").children.length >= 1, file + ": feed renders events");
  t.dom.window.close();
}

(async function () {
  await checkFull("chat-map-template-v21.html");
  await checkBasic("chat-map-template-v2.html");
  await checkBasic("chat-map-template.html");
  if (failures) { console.log("test-smoke: " + failures + " FAILED"); process.exit(1); }
  console.log("test-smoke: all passed");
})();
