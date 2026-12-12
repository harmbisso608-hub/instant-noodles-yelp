import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Your Instant Noodles' One-Line Yelp Review of Your Life Choices. One
// packet, third visit this week, writing the review the human earned:
// dinner at 2 a.m., mug unwashed, faith in the 9 a.m. deadline intact.
const review =
  "★★☆☆☆ Third packet this week at 2 a.m.; he calls it dinner, ignores the unwashed mug, and still expects us both to ace the 9 a.m. deadline.";

const MAX = 199;
// Count code points, so each star counts once, the way the gate reads it.
const size = [...review].length;
if (size < 1 || size > MAX) {
  throw new Error(`review is ${size} characters, outside the 1-${MAX} gate`);
}
if (review.includes("\n")) {
  throw new Error("Yelp allows one line here, not a memoir");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

if (readFileSync("/output/entry.txt", "utf8") !== review) {
  throw new Error("the review on disk is not the review above");
}

console.log(`${review} (${size}/${MAX} characters)`);
