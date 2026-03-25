// controllers/postController.js
import Post from "../models/Post.js";

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ msg: "Post not found" });

  // 🔥 AUTHORIZATION CHECK
  if (post.user.toString() !== req.user) {
    return res.status(403).json({ msg: "Not authorized" });
  }

  await post.deleteOne();

  res.json({ msg: "Post deleted" });
};