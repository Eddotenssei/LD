
import bcrypt from "bcrypt";

export const hashPassword = async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    req.body.password = await bcrypt.hash(password, 10);

    next();

  } catch (error) {
    return res.status(500).json({
      message: "Password hashing failed",
    });
  }
};
