import User from "../models/users.js";

export async function findUserByEmail(email) {
  return User.findOne({ email });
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
