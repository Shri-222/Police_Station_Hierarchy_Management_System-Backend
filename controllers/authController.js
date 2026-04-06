import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, unitId: user.unitId },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.json({ token, unitId: user.unitId });

    // console.log("User logged in:", { email: user.email, unitId: user.unitId });

  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export default { login };