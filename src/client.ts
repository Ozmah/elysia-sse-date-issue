import { treaty } from "@elysiajs/eden";
import type { App } from "./index";

const client = treaty<App>("http://localhost:3000");

async function reproduce() {
  console.log("🔍 Eden Treaty SSE Date Auto-Parsing Issue\n");
  console.log("Sending request to /stream...\n");

  const { data: stream, error } = await client.stream.post();

  if (error) {
    console.error("Error:", error);
    process.exit(1);
  }

  if (!stream) {
    console.error("No stream received");
    process.exit(1);
  }

  for await (const chunk of stream) {
    console.log("=== Received chunk ===");
    console.log("Raw chunk:", chunk);
    console.log("");

    const { date, folio, name } = chunk.data;
    // Cast to unknown to bypass TS - at runtime date IS a Date due to the issue
    const dateValue = date as unknown;

    console.log("Field analysis:");
    console.log(`  date: "${date}" (type: ${typeof dateValue}, isDate: ${dateValue instanceof Date})`);
    console.log(`  folio: "${folio}" (type: ${typeof folio})`);
    console.log(`  name:  "${name}" (type: ${typeof name})`);
    console.log("");

    // The issue: date should be a string but it's a Date object
    if (dateValue instanceof Date) {
      console.log("❌ ISSUE CONFIRMED: 'date' was auto-converted from string to Date object");
      console.log(`   Expected: string "01/05/2026"`);
      console.log(`   Received: Date object ${(dateValue as Date).toISOString()}`);
      console.log("");
      console.log("This breaks:");
      console.log("  - React rendering (Objects are not valid as React child)");
      console.log("  - TypeScript type safety (expected string, got Date)");
      console.log("  - String operations on the value");
    } else {
      console.log("✅ 'date' is correctly a string");
    }
  }

  process.exit(0);
}

reproduce();
