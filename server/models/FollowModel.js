const { database } = require("../config/mongodb");

class FollowModel {
  static collection() {
    return database.collection("follows");
  }

  static async findByFollowerAndFollowing(followerId, followingId) {
    return await this.collection().findOne({ followerId, followingId });
  }

  static async createFollow(newFollow) {
    await this.collection().insertOne(newFollow);
    return newFollow;
  }
}

module.exports = FollowModel;
