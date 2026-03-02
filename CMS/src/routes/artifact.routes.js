const router = require("express").Router();
const ctrl = require("../controllers/artifact.controller");
const auth = require("../middlewares/auth.middlewares");

router.post("/create", auth, ctrl.createArtifact);
router.get("/get", auth, ctrl.getArtifacts);

// Like
router.post("/like/:id", auth, ctrl.likeArtifact);
router.get("/like/:id", auth, ctrl.likeArtifact);

// Comment
router.post("/comment/:id", auth, ctrl.commentArtifact);
router.get("/comment/:id", auth, ctrl.commentArtifact);

module.exports = router;