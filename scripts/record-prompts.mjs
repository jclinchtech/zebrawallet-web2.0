// Recover this chat's exact generation inputs for an auditable asset record, without exporting other content.
import {readFile,writeFile} from "node:fs/promises";
const session="C:/Users/JclinchSunny/.codex/sessions/2026/10/06/rollout-2026-10-06T10-02-10-01a11072-effb-7890-ae7f-e28da8437b0c.jsonl";
const records=[];
for(const line of (await readFile(session,"utf8")).split("\n")){
  if(!line.includes("image_gen__imagegen"))continue;
  try{const entry=JSON.parse(line);if(entry.type!=="response_item"||!["function_call","custom_tool_call"].includes(entry.payload?.type)||!["functions.exec","exec"].includes(entry.payload?.name))continue;
    const input=entry.payload.arguments??entry.payload.input;if(typeof input==="string"&&input.includes("tools.image_gen__imagegen("))records.push({timestamp:entry.timestamp,input});
  }catch{/* Skip partial session records; never export message/output content. */}
}
await writeFile("content/asset-generation-records.json",JSON.stringify(records,null,2));console.log(`Recorded ${records.length} exact image-generation tool inputs from this task.`);
