const { database } = require("../config/mongodb");
const { hash } = require("../helpers/bcrypt");
const { ObjectId } = require("mongodb");

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async create(newUser) {
    /**
     * Logic menyimpan data user
     * -validasi input:
     *     - semua field wajib diisi
     *     - email harus valid formatnya dan unik
     *     - username harus unik
     *     - password minimal 5 karakter
     * - password harus di-hash sebelum disimpan
     * - simpan data user ke database
     * - return data user yang baru dibuat (tanpa password)
     */
    if (
      !newUser.name ||
      !newUser.username ||
      !newUser.email ||
      !newUser.password
    ) {
      throw new Error("All fields are required");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newUser.email)) {
      throw new Error("Invalid email format");
    }

    if (newUser.password.length < 5) {
      throw new Error("Password must be at least 5 characters long");
    }

    const existingEmail = await this.collection().findOne({
      $or: [{ email: newUser.email }, { username: newUser.username }],
    });
    if (existingEmail) {
      throw new Error("Email or username already exists");
    }

    const hashedPassword = hash(newUser.password);
    newUser.password = hashedPassword;

    const result = await this.collection().insertOne(newUser);
    return {
      _id: result.insertedId,
      name: newUser.name,
      username: newUser.username,
      email: newUser.email,
    };
  }

  static async findByUsername(username) {
    return await this.collection().findOne({ username });
  }

  static async findById(id) {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  }

  static async findUser(name = "") {
    const users = await this.collection()
      .find({
        $or: [
          { name: { $regex: name, $options: "i" } },
          { username: { $regex: name, $options: "i" } },
        ],
      })
      .toArray();
    return users;
  }

  static async getUserById(id) {
    const agg = [
      {
        $match: {
          _id: new ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followerId",
          as: "followings",
        },
      },
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "followingId",
          as: "followers",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followings.followingId",
          foreignField: "_id",
          as: "followingUsers",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "followers.followerId",
          foreignField: "_id",
          as: "followerUsers",
        },
      },
    ];
    const result = await this.collection().aggregate(agg).toArray();

    return result[0];
  }
}

module.exports = UserModel;
