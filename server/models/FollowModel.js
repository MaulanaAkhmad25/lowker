const { ObjectId } = require("mongodb");
const { database } = require("../config/mongodb");
const UserModel = require("./UserModel");

class FollowModel {
  static collection() {
    return database.collection("follows");
  }

  static async followUser(newFollow) {
    if (!newFollow.followingId) {
      throw new Error("Following ID is required");
    }

    if (!newFollow.followerId) {
      throw new Error("Follower ID is required");
    }

    const userFollowingExists = await UserModel.findById(newFollow.followingId);

    if (!userFollowingExists) {
      throw new Error("User you want to follow does not exist");
    }

    newFollow.followingId = new ObjectId(newFollow.followingId);
    newFollow.followerId = new ObjectId(newFollow.followerId);

    if (newFollow.followerId.equals(newFollow.followingId)) {
      throw new Error("You cannot follow yourself");
    }

    const existingFollow = await this.collection().findOne({
      followingId: newFollow.followingId,
      followerId: newFollow.followerId,
    });

    if (existingFollow) {
      throw new Error("You already follow this user");
    }

    const result = await this.collection().insertOne(newFollow);
    return newFollow;
  }
}

module.exports = FollowModel;
