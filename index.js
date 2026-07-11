const { cached, disconnectCache } = require("./cache");

const getBigJson = (json) => json;

const getBigJsonCached = cached(getBigJson);

const json = [
  {
    index: 6,
    name: "Abigail Davenport",
    isActive: true,
    example: {
      id: 1,
      value: [],
    },
  },
];

const main = async () => {
  console.log(new Date());

  console.log("caching JSON");
  await getBigJsonCached(json);
  console.log("caching finished");

  await disconnectCache();
  console.log("disconnected from cache");
};

main();
