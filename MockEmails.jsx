// ...existing code...
export const mockEmails = Array.from({ length: 200 }, (_, i) => {
  const categories = ["priority", "promotion", "phishing", "spam"];
  const c = categories[Math.floor(Math.random() * categories.length)];
  return {
    id: i + 1,
    from: `user${i + 1}@example.com`,
    subject: `${c.charAt(0).toUpperCase() + c.slice(1)} Mail #${i + 1}`,
    body: `This is a sample ${c} email number ${i + 1}.`,
    category: c,
  };
});