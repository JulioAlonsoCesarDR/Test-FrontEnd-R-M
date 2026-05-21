module.exports = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest",   // 👈 transforma TS/TSX
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // respeta tu alias de tsconfig
  },
};
