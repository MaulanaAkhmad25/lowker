const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static async createPost(newPost) {
    const result = await this.collection().insertOne(newPost);
    return newPost;
  }

  static async getAllPosts() {
    const agg = [
      {
        $sort: {
          createdAt: -1,
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "author",
        },
      },
      {
        $unwind: {
          path: "$author",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          "author.password": false,
        },
      },
      {
        $addFields: {
          commentNumbers: {
            $size: "$comments",
          },
          likeNumbers: {
            $size: "$likes",
          },
        },
      },
    ];
    const result = await this.collection().aggregate(agg).toArray();

    return result;
  }

  static async getPostById(id) {
    const agg = [
      {
        $match: {
          _id: new ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "author",
        },
      },
      {
        $unwind: {
          path: "$author",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          "author.password": false,
        },
      },
    ];
    const result = await this.collection().aggregate(agg).toArray();

    return result[0];
  }

  static async addNewComment(postId, newComment) {
    const result = await this.collection().updateOne(
      { _id: new ObjectId(postId) },
      {
        $push: {
          comments: newComment,
        },
      },
    );

    return newComment;
  }

  static async addNewLike(postId, newLike) {
    const addedNewLike = await this.collection().updateOne(
      {
        _id: new ObjectId(postId),
      },
      {
        $push: {
          likes: newLike,
        },
      },
    );

    return addedNewLike;
  }

  static async findExistingLike(postId, username) {
    const post = await this.collection().findOne({
      _id: new ObjectId(postId),
      "likes.username": username,
    });
    return post;
  }

  static async removeLike(postId, username) {
    const result = await this.collection().updateOne(
      {
        _id: new ObjectId(postId),
      },
      {
        $pull: {
          likes: { username },
        },
      },
    );
    return result;
  }
}

module.exports = PostModel;
