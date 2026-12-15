import {
  getAllUsersService,
  getUserByIdService,
} from "../services/user.service.js";

export async function getAllUsersController(req, res) {
  const filter = req.query.role ? { role: req.query.role } : {};
  const users = await getAllUsersService(filter);

  return res.status(200).json({
    success: true,
    data: users,
  });
}

export async function getUserByIdController(req, res) {
  const user = await getUserByIdService(req.params.id);

  return res.status(200).json({
    success: true,
    data: user,
  });
}
