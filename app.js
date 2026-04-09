const express = require("express");
const path = require("path");
const fileUpload = require("express-fileupload");
//const axios = require("axios");
// const FormData = require("form-data");
// const fs = require("fs");
const filesPayloadExists = require("./middleware/filesPayloadExists");
const fileExtLimiter = require("./middleware/fileExtLimiter");
const fileSizeLimiter = require("./middleware/fileSizeLimiter");

const port = 5000;
const app = express();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post(
  "/upload",
  fileUpload({ createParentPath: true }),
  filesPayloadExists,
  fileExtLimiter([".png", ".jpg", ".jpeg"]),
  fileSizeLimiter,
  (req, res) => {
    
    // Uncomment the following code to forward uploads to a remote API (Python Flask service on port 5001) and comment out the local file saving logic below. Make sure to adjust the URL and form data structure as needed for your backend API.
    
    // const formData = new FormData();
    //     const data = req.body.data;
    //     const { file } = req.files;
    //     console.log(file);
    //     formData.append("data", JSON.stringify(JSON.parse(data)));
    //     formData.append("file", file.data, {
    //       filename: file.name,
    //       contentType: file.mimetype,
    //     });
    //     axios
    //       .post("http://127.0.0.1:5001/upload/patients", formData, {
    //         headers: {
    //           ...formData.getHeaders(),
    //         },
    //       })
    //       .then((response) => {
    //         console.log(response.data);
    //         res.send(response.data);
    //       })
    //       .catch((error) => {
    //         console.error(error);
    //         res.status(500).send(error.message);
    //       });

    Object.keys(req.files).forEach((key) => {
      const filepath = path.join(__dirname, "files", "file"+Date.now()+path.extname(req.files[key].name));
      req.files[key].mv(filepath, (err) => {
        if (err) return res.status(500).json({ status: "error", message: err });
      });
    });

    return res.json({
      status: "logged",
      message: Object.keys(req.files).toString(),
    });
  }
);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));




