import buildServer from "./app";

const server = buildServer();

const startServer = () => {
  try {
    const port = process.env.PORT || 3000;
    server.listen(
      {
        port: port,
        host: "0.0.0.0",
      },
      () => {
        console.log(`${new Date()}`);
        console.log(`Server run in: http://localhost:${port}`);
      }
    );
  } catch (error) {
    console.log(`Server crush:${error}`);
    process.exit(1);
  }
};
startServer();
