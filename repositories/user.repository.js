import User from "../models/users.js";

export async function findUserByEmail(email) {
  return User.findOne({ email });
}

export async function findUserByEmailWithPassword(email) {
  return User.findOne({ email }).select("+password");
}

export async function findUserById(id) {
  return User.findById(id);
}

export async function findAllUsers(filter = {}) {
  return User.find(filter);
}

export async function createUser(userDto) {
  return User.create({
    name: userDto.name,
    email: userDto.email,
    password: userDto.password,
    role: userDto.role,
    location: userDto.location,
  });
}

export async function updateUserRepository(id, data) {
  return User.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true },
  );
}
