const express = require("express");
const {connectToMongoDB} = require("./connect");
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const app = express();
const port = 8001;
connectToMongoDB("mongodb://localhost:27017/short-url")
.then(() => console.log('MongoDB Connected'));
app.use(express.json()); // for JSON requests
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/url", urlRoute);
app.get('/url/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        {
            $push:{
                VisitHistory: {
                    timestamps: Date.now(),
                },
            },
        }
    );
    res.redirect(entry.redirectedURL);
});
app.listen(port, () => console.log(`Server started at port ${port}`))