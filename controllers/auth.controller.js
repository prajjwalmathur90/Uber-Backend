import { createUserDto } from "../dtos/user.dto.js";
import { createUserService } from "../services/auth.service.js";

export async function createUserController(req, res) {
  const userDto = createUserDto(req.body);
  const user = await createUserService(userDto);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: user,
  });
}
