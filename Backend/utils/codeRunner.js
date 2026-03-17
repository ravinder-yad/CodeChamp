// 🧠 Simple Code Runner (Mock Judge)

const runCode = async (code, language, testCases) => {
  let passed = 0;
  let total = testCases.length;

  for (let test of testCases) {
    try {
      // ⚠️ Simulation (real execution nahi hai)
      if (code.includes(test.output)) {
        passed++;
      }
    } catch (error) {
      return {
        status: "Runtime Error",
        runtime: 0,
        memory: 0
      };
    }
  }

  // result decide
  if (passed === total) {
    return {
      status: "Accepted",
      runtime: Math.floor(Math.random() * 100),
      memory: Math.floor(Math.random() * 50)
    };
  } else {
    return {
      status: "Wrong Answer",
      runtime: Math.floor(Math.random() * 100),
      memory: Math.floor(Math.random() * 50)
    };
  }
};

module.exports = runCode;