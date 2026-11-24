const express = require("express");
const sequelize = require("./config/db");

const app = express();

const User = require("./models/user");
const Progress = require("./models/progress");

User.hasMany(Progress, { foreignKey: "userId", onDelete: "CASCADE" });
Progress.belongsTo(User, { foreignKey: "userId" });

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/progress", async (req, res) => {
  try {
    const { date, studyTime, topics, workDone, problems, tomorrow } = req.body;

    let user = await User.findOne();
    if (!user) {
      user = await User.create({
        name: "Sidra",
        email: "sidra@example.com"
      });
    }

    await Progress.create({
      date,
      studyTime,
      topics,
      workDone,
      problems,
      tomorrow,
      userId: user.id
    });

    res.redirect("/progress");
  } catch (error) {
    console.log(error);
    res.status(500).send("Something went wrong");
  }
});

app.post("/progress/update/:id", async (req, res) => {
    try {
        const {
            date,
            studyTime,
            topics,
            workDone,
            problems,
            tomorrow
        } = req.body;

        await Progress.update(
            {
                date,
                studyTime,
                topics,
                workDone,
                problems,
                tomorrow
            },
            {
                where: {
                    id: req.params.id
                }
            }
        );

        res.redirect("/progress");

    } catch (error) {
        console.log(error);
        res.status(500).send("Something went wrong");
    }
});

sequelize.sync()
  .then(() => {
    console.log("Database and table ready");
  })
  .catch((err) => {
    console.log(err);
  });
app.get("/progress", async (req, res) => {
    try {
        const progresses = await Progress.findAll({
            order: [["date", "DESC"], ["id", "DESC"]]
        });

        res.render("progress", { progresses });
    } catch (error) {
        console.log(error);
        res.status(500).send("Something went wrong: " + (error.message || error));
    }
});

app.post("/progress/delete/:id", async (req, res) => {
    try {
        await Progress.destroy({
            where: {
                id: req.params.id
            }
        });

        res.redirect("/progress");

    } catch (error) {
        console.log(error);
        res.status(500).send("Something went wrong");
    }
});

app.get("/progress/edit/:id", async (req, res) => {
    try {
        const progress = await Progress.findByPk(req.params.id);

        res.render("edit", { progress });

    } catch (error) {
        console.log(error);
        res.status(500).send("Something went wrong");
    }
});

app.get("/create-user", async (req, res) => {
  try {
    const user = await User.create({
      name: "Sidra",
      email: "sidra@example.com"
    });

    res.send(user);
  } catch (error) {
    console.log(error);
    res.status(500).send("Something went wrong");
  }
});

app.get("/create-progress", async (req, res) => {
  try {
    const progress = await Progress.create({
      date: "2026-08-16",
      studyTime: "2 hours",
      topics: "Sequelize Associations",
      workDone: "Learned hasMany and belongsTo",
      problems: "Understanding foreign keys",
      tomorrow: "Practice Sequelize",
      UserId: 1
    });

    res.send(progress);
  } catch (error) {
    console.log(error);
    res.status(500).send("Something went wrong");
  }
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});