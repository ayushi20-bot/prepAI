const cleanResumeText = (text = "") => {
  return text.replace(/\s+/g, " ").trim();
};

module.exports = cleanResumeText;