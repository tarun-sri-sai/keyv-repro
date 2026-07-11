const { cached } = require("./cache");

const getBigJson = (json) => json;

const getBigJsonCached = cached(getBigJson);

const bigJson = [
  {
    _id: "6a52175786518f46d80242bb",
    index: 6,
    guid: "d4fd0ae9-bb5b-443f-a382-7cafb20070d8",
    isActive: true,
    balance: "$3,370.39",
    picture: "http://placehold.it/32x32",
    age: 33,
    eyeColor: "brown",
    name: "Abigail Davenport",
    gender: "female",
    company: "SNORUS",
    email: "abigaildavenport@snorus.com",
    phone: "+1 (834) 567-3682",
    address: "524 Sullivan Place, Como, Wisconsin, 6051",
    about:
      "Eiusmod cillum in cupidatat eu ea ea ullamco dolore non deserunt non cupidatat fugiat esse. Eiusmod mollit dolor voluptate sit aliquip ut do ad commodo velit qui sunt anim reprehenderit. Eu sit proident ullamco officia Lorem proident pariatur mollit nisi eu fugiat duis esse proident. Ad deserunt minim pariatur elit pariatur eiusmod proident in anim magna. Tempor mollit dolore veniam incididunt anim cillum reprehenderit mollit pariatur amet amet ullamco. Irure laborum elit ex non tempor ex occaecat ad veniam irure cupidatat.\r\n",
    registered: "2015-01-23T09:08:37 -06:-30",
    latitude: 33.411257,
    longitude: -77.421805,
    tags: ["amet", "labore", "non", "ut", "amet", "anim", "veniam"],
    friends: [
      {
        id: 0,
        name: "Peggy Hale",
      },
      {
        id: 1,
        name: "Tammie Bowman",
      },
      {
        id: 2,
        name: "Olivia Haney",
      },
    ],
    greeting: "Hello, Abigail Davenport! You have 1 unread messages.",
    favoriteFruit: "apple",
  },
];

console.log(new Date());
console.log("caching big JSON");
getBigJsonCached(bigJson).then((_) => console.log("caching finished"));
