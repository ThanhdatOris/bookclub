import fs from "fs";
import path from "path";
import prisma from "../src/lib/db";

async function main() {
  console.log(`Start seeding members from CSV...`);
  
  const csvPath = path.join(__dirname, "Danh sách CLB 2025 - 2026.csv");
  
  if (!fs.existsSync(csvPath)) {
    console.error(`CSV file not found at: ${csvPath}`);
    process.exit(1);
  }

  const fileContent = fs.readFileSync(csvPath, "utf-8");
  
  // Split lines and filter out empty lines
  const lines = fileContent.split(/\r?\n/).filter(line => line.trim() !== "");

  // Remove header if present (check first line)
  if (lines.length > 0 && lines[0].startsWith("slug,")) {
    lines.shift();
  }

  let count = 0;

  for (const line of lines) {
    // Simple CSV split (assuming no commas in values based on the sample)
    const columns = line.split(",");
    
    if (columns.length < 5) {
      console.warn(`Skipping invalid line: ${line}`);
      continue;
    }

    const slug = columns[0].trim();
    const salutation = columns[1].trim();
    const fullName = columns[2].trim();
    const studentId = columns[3].trim();
    const position = columns[4].trim();

    // Skip if essential data is missing
    if (!slug || !fullName) {
      continue;
    }

    await prisma.guestSN8.upsert({
      where: { slug },
      update: {
        salutation,
        fullName,
        studentId,
        position,
      },
      create: {
        slug,
        salutation,
        fullName,
        studentId,
        position,
        isOpened: false,
        confirmed: false,
      },
    });
    
    count++;
    // Log every 50 records to reduce noise
    if (count % 50 === 0) {
      console.log(`Processed ${count} records...`);
    }
  }
  
  console.log(`Seeding finished. Total records processed: ${count}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
