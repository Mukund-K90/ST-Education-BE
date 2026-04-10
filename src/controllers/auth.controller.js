import jwt from 'jsonwebtoken';
import status from 'http-status';
import config from '../config/config.js';

const adminLogin = (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== config.adminEmail || password !== config.adminPassword) {
      return res.status(status.UNAUTHORIZED).json({
        success: false,
        message: 'Invalid credentials.',
      });
    }

    const token = jwt.sign({ email, role: 'admin' }, config.jwtSecret, {
      expiresIn: '1d',
    });

    return res.status(status.OK).json({
      success: true,
      message: 'Admin Login successfully.',
      data: token,
    });
  } catch (error) {
    console.error(error);
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  adminLogin,
};
