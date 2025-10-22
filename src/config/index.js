var config = {};
if (process.env.NODE_ENV === "development") {
   config = {
    host: "123.56.45.66",
    port: 7166
  };
  // api/DataTransferMongo/getMongoFile
  config.url = `http://${config.host}:${config.port}/`;
  config.wsurl = `ws://${config.host}:${config.port}/`;
} 

export default config;
