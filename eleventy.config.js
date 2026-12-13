export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Newest release first
  eleventyConfig.addFilter("byReleaseDesc", (items) =>
    [...items].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
  );

  // Pick the field for the current language, falling back to English
  eleventyConfig.addFilter("t", (value, lang) => {
    if (value && typeof value === "object") return value[lang] ?? value.en;
    return value;
  });

  // Section name or subtitle typed in the panel, else the default text
  eleventyConfig.addFilter("sectionText", (fallback, sections, id, field, lang) =>
    sections?.text?.[id]?.[field]?.[lang] || fallback
  );

  // Split-flap tiles: pads short text with blank tiles and never cuts long text
  eleventyConfig.addFilter("chars", (str, length) =>
    String(str).toUpperCase().padEnd(length, " ").split("")
  );

  // Longest text in a field, so every row of the board gets the same number of tiles
  eleventyConfig.addFilter("longest", (items, field, min) =>
    Math.max(min, ...(items || []).map((i) => String(i[field] || "").length))
  );

  eleventyConfig.addFilter("range", (from, to) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i)
  );

  // Shows split by the build date: upcoming soonest first, past most recent first
  eleventyConfig.addFilter("upcoming", (shows, today) =>
    shows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  );
  eleventyConfig.addFilter("past", (shows, today) =>
    shows.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date))
  );

  eleventyConfig.addGlobalData("build", () => ({
    year: new Date().getFullYear(),
    today: new Date().toISOString().slice(0, 10),
    preview: process.env.PREVIEW === "1",
  }));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
