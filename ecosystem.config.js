module.exports = {
  apps: [
    {
      name: "flytourista",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001",
      cwd: "./",
      watch: false,
    },
  ],
};

