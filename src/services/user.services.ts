import { User } from '../models/user.model';
import redisClient from '../config/redis';
import bcrypt from 'bcrypt';

export class UserService {
  async createUser(userData: { name: string; email: string; password: string }) {
    // Hash the password before storing
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
    
    const user = new User({
      ...userData,
      password: hashedPassword
    });
    await user.save();
    
    // Clear users cache
    await redisClient.del('users:all');
    
    return user;
  }

  async getAllUsers() {
    // Check cache first
    const cachedUsers = await redisClient.get('users:all');
    if (cachedUsers) {
      return JSON.parse(cachedUsers);
    }

    const users = await User.find().select('-password');
    
    // Cache for 5 minutes
    await redisClient.setEx('users:all', 300, JSON.stringify(users));
    
    return users;
  }

  async getUserById(id: string) {
    const cacheKey = `user:${id}`;
    
    // Check cache
    const cachedUser = await redisClient.get(cacheKey);
    if (cachedUser) {
      return JSON.parse(cachedUser);
    }

    const user = await User.findById(id).select('-password');
    
    if (user) {
      // Cache for 10 minutes
      await redisClient.setEx(cacheKey, 600, JSON.stringify(user));
    }
    
    return user;
  }

  async updateUser(id: string, updateData: Partial<{ name: string; email: string }>) {
    const user = await User.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (user) {
      // Clear relevant cache
      await redisClient.del('users:all');
      await redisClient.del(`user:${id}`);
    }

    return user;
  }

  async deleteUser(id: string) {
    const user = await User.findByIdAndDelete(id);
    
    if (user) {
      // Clear cache
      await redisClient.del('users:all');
      await redisClient.del(`user:${id}`);
    }
    
    return user;
  }

  async verifyPassword(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) {
      return null;
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
      // Return user without password
      const { password: _, ...userWithoutPassword } = user.toObject();
      return userWithoutPassword;
    }
    
    return null;
  }
}

