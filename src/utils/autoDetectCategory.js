function autoDetectCategory(description) {
  const text = description.toLowerCase();

  if (
    text.includes("cement") ||
    text.includes("steel") ||
    text.includes("brick") ||
    text.includes("sand") ||
    text.includes("rod")
  ) {
    return "materials";
  }

  if (
    text.includes("consulting") ||
    text.includes("service") ||
    text.includes("installation") ||
    text.includes("repair")
  ) {
    return "services";
  }

  return "general";
}

export default autoDetectCategory;