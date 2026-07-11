const { cached } = require("./cache");

const getBigJson = (json) => json;

const getBigJsonCached = cached(getBigJson);

const json = [
  {
    index: 6,
    name: "Abigail Davenport",
    isActive: true,
    example: {
      id: 1,
      value: []
    },
  },
];

console.log(new Date());
console.log("caching JSON");
getBigJsonCached(json).then((_) => console.log("caching finished"));
