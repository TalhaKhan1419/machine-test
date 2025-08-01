const csv = require("csv-parser");
const XLSX = require("xlsx");
const stream = require("stream");
const User = require("../models/user");
const Task = require("../models/task");

// ✅ Parse File
async function parseFile(fileBuffer, mimetype) {
  return new Promise((resolve, reject) => {
    let items = [];

    if (mimetype === "text/csv" || mimetype === "application/vnd.ms-excel") {
      const bufferStream = new stream.PassThrough();
      bufferStream.end(fileBuffer);

      bufferStream.pipe(csv())
        .on("data", (row) => {
          if (row.FirstName && row.Phone) {
            items.push({
              firstName: row.FirstName,
              phone: row.Phone,
              notes: row.Notes || ""
            });
          }
        })
        .on("end", () => resolve(items))
        .on("error", reject);
    } else {
      const workbook = XLSX.read(fileBuffer, { type: "buffer" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet);

      rows.forEach(row => {
        if (row.FirstName && row.Phone) {
          items.push({
            firstName: row.FirstName,
            phone: row.Phone,
            notes: row.Notes || ""
          });
        }
      });
      resolve(items);
    }
  });
}

// ✅ Distribute Items
function distributeItems(items, agents) {
  let distributed = [];
  let agentCount = agents.length;
  let base = Math.floor(items.length / agentCount);
  let extra = items.length % agentCount;

  let start = 0;
  agents.forEach((agent, i) => {
    let count = base + (i < extra ? 1 : 0);
    let assigned = items.slice(start, start + count);
    start += count;

    distributed.push({
      agentId: agent._id,
      tasks: assigned
    });
  });

  return distributed;
}

// ✅ Main Controller
exports.uploadAndDistribute = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    const items = await parseFile(req.file.buffer, req.file.mimetype);

    if (!items.length) {
      return res.status(400).json({ msg: "Invalid or empty file" });
    }

    const agents = await User.find({ role: "agent" });
    if (!agents.length) {
      return res.status(400).json({ msg: "No agents found to distribute tasks" });
    }

    const distributed = distributeItems(items, agents);

    await Task.deleteMany(); // optional: clear old tasks
    await Task.insertMany(distributed);

    res.json({ msg: "Tasks distributed successfully", distributed });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};
