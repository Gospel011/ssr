const express = require("express");
const ejs = require("ejs");
const morgan = require("morgan");
const path = require("path");
const { format } = require("date-fns");

const app = express();

app.set("views", path.join(__dirname, "../views"));
app.set("view engine", "ejs");

app.use(morgan("dev"));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

console.log();

app.get("/", async (req, res, next) => {
  const ejsData = {
    title: "New Shoe Arrivals",
    name: "James Spurling",
    collectionLink: "www.storelink.com/new-arrivals",
    includeFreeShipping: true,
    freeShippingDeadline: format(new Date(), "MMM dd hh:mm a"),
    supportEmail: "support@urbanedge.com",
    supportPhone: "+1 (555) 342-9987",
    websiteUrl: "www.urbanedge.com",
    items: [
      {
        title: "Aurora Leather Tote",
        description:
          "Handcrafted from premium Italian leather, perfect for work or weekends.",
      },
      {
        title: "Solaris Smartwatch Pro",
        description:
          "Sleek design with health tracking, GPS, and 10-day battery life.",
      },
      {
        title: "LuxeBlend Coffee Kit",
        description:
          "A complete set for coffee lovers, featuring our signature roast and stainless-steel French press.",
      },
    ],
  };

  //* incase we need the raw rendered html for anything, like sending emails for example.
  //   const file = await ejs.renderFile(
  //     path.join(__dirname, "../views/index.ejs"),
  //     ejsData
  //   );

  res.render("index", ejsData);

  //   res.send(file);
});

app.listen(8000, () => {
  console.log("App is running on port 8000");
});
