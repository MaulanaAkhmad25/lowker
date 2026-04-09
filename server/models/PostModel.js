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
    const result = await this.collection().findOneAndUpdate(
      {
        _id: new ObjectId(postId),
      },
      {
        $push: {
          comments: newComment,
        },
      },
      {
        returnDocument: "after",
      },
    );

    return newComment;
  }
}

module.exports = PostModel;
